import {envs} from './config/config.js'
//const {envs} = require('./config/config')
import { startServer } from './server/server.js'
//const { startServer } = require('./server/server')

const main = ()=>{
     startServer({
        port: envs.PORT,
        public_path: envs.PUBLIC_PATH
    })
}

(async()=>{
    main()
})()