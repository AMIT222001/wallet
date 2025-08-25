import e from 'express';
import app from './app.js';
import {ENV} from './config/env.js';
app.listen( ENV.PORT,()=>{
  console.log(`server is runnig on ${ENV.PORT}`)
});