const {envs} = require('./config/config')
const { startServer } = require('./server/server')

const main = ()=>{
     startServer({
        port: envs.PORT,
        public_path: envs.PUBLIC_PATH
    })
}

(async()=>{
    main()
})()