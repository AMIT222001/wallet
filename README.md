# wallet2@1.0.0





## Installation
Download node at [nodejs.org](http://nodejs.org) and install it, if you haven't already.

```sh
npm install wallet2 --save
```

This package is provided in these module formats:

- CommonJS




## Dependencies

- [@prisma/client](https://github.com/prisma/prisma): Prisma Client is an auto-generated, type-safe and modern JavaScript/TypeScript ORM for Node.js that's tailored to your data. Supports PostgreSQL, CockroachDB, MySQL, MariaDB, SQL Server, SQLite & MongoDB databases.
- [argon2](https://github.com/ranisalt/node-argon2): An Argon2 library for Node
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js): A bcrypt library for NodeJS.
- [crypto](https://github.com/npm/deprecate-holder): 
- [dotenv](https://github.com/motdotla/dotenv): Loads environment variables from .env file
- [ethers](https://github.com/ethers-io/ethers.js): A complete and compact Ethereum library, for dapps, wallets and any other tools.
- [express](): 
- [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken): JSON Web Token implementation (symmetric and asymmetric)
- [zod](https://github.com/colinhacks/zod): TypeScript-first schema declaration and validation library with static type inference


## Dev Dependencies

- [prisma](https://github.com/prisma/prisma): Prisma is an open-source database toolkit. It includes a JavaScript/TypeScript ORM for Node.js, migrations and a modern GUI to view and edit the data in your database. You can use Prisma in new projects or add it to an existing one.


## License
[ISC]()


--------------------------------------------------------------------------------------
1. Project Overview
Description:
 A basic Ethereum wallet application that allows users to:
Sign up / Login


Create a wallet


Send ETH


View transaction history


Show wallet details


Check balance of any wallet


Tech Stack:
Backend: Node.js + Express.js


Database: Prisma + PostgreSQL (or MySQL)


Ethereum Provider: Alchemy (Sepolia testnet)


Security: Argon2 (password hashing), JWT (authentication)


Input validation: Zod



API ENDPOINTS
api/auth/login
api/auth/signup
api/transaction/send for sending eth that need wallet id , to , amount with token prove of login
api/transaction/history/:userId this will give all the transactions related to that user 
api/wallet/create for wallet creation for user
api/wallet/show will show all wallets of user 
api/wallet/balance/:    address will receive :address of that wallet and give balance inside that wallet





SCHEMA FOR APPLICATION 

model User {
  id        Int       @id @default(autoincrement())
  email     String    @unique
  password  String
  wallets   Wallet[]  // One user can have multiple wallets
  transactions Transaction[] // Optional: all transactions of the user
  createdAt DateTime  @default(now())
}

model Wallet {
  id          Int           @id @default(autoincrement())
  address     String        @unique
  privateKey  String
  mnemonic    String?       // optional mnemonic
  user        User          @relation(fields: [userId], references: [id])
  userId      Int
  transactions Transaction[] 
  createdAt   DateTime       @default(now())
}


model Transaction {
  id            Int      @id @default(autoincrement())
  fromWallet    Wallet   @relation(fields: [fromWalletId], references: [id])
  fromWalletId  Int
  user          User?    @relation(fields: [userId], references: [id]) // optional direct link
  userId        Int?
  toAddress     String
  amount        Float
  txHash        String   @unique
  status        String   // "pending", "confirmed", "failed"
  gasUsed       Int?
  createdAt     DateTime @default(now())
}
user->wallet 1:M
User->transaction 1:M
wallet->transaction 1:M
