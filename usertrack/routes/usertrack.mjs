import {default as express } from 'express';
const router = express.Router();

router.get('/', async function (req,res){
    try{

        let viewCount = req.cookies.viewCount ? parseInt(req.cookies.viewCount) : 0;
        viewCount += 1;

        console.log("session: ", req.session);

        res.cookie('viewCount', viewCount, {maxAge: 1000*60*60, httpOnly: true});
        res.render('usertrack', {viewCount});
    }catch(error){
        res.status(500).send(error.message);
    }
});

router.post('/', function(req, res){
    try{
        let newItem = req.body.todo;
        if(!req.session.list){
            req.session.list = [];
        }

        req.session.list.push(newItem);
        console.log("session: ", req.session);
        res.render('usertrack', {todo: req.session.list});
    }catch(error){
        res.status(500).send(error.message);
    }
});
export default router;