import mongoose from 'mongoose';

const staleIndexName = 'email_1';
const emailIndexName = 'email_unique';

async function migrate() {
  process.loadEnvFile('.env');

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not set');
  }

  const connection = await mongoose.createConnection(uri).asPromise();
  try {
    const users = connection.db!.collection('users');
    const duplicateEmails = await users
      .aggregate([
        { $match: { email: { $type: 'string' } } },
        { $group: { _id: '$email', count: { $sum: 1 } } },
        { $match: { count: { $gt: 1 } } },
      ])
      .toArray();

    if (duplicateEmails.length > 0) {
      throw new Error(
        `Cannot create ${emailIndexName}: duplicate email values exist (${duplicateEmails
          .map(({ _id }) => _id)
          .join(', ')})`,
      );
    }

    const indexes = await users.listIndexes().toArray();
    const staleIndex = indexes.find((index) => index.name === staleIndexName);
    const isStaleUniqueEmailIndex =
      staleIndex?.unique === true &&
      JSON.stringify(staleIndex.key) === JSON.stringify({ email: 1 }) &&
      !staleIndex.partialFilterExpression;

    if (isStaleUniqueEmailIndex) {
      await users.dropIndex(staleIndexName);
      console.log(`Dropped stale index ${staleIndexName}.`);
    }

    await users.createIndex(
      { email: 1 },
      {
        name: emailIndexName,
        unique: true,
        partialFilterExpression: { email: { $type: 'string' } },
      },
    );
    console.log(`Ensured partial unique index ${emailIndexName}.`);
  } finally {
    await connection.close();
  }
}

migrate().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});