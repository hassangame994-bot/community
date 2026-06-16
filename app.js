//import the libaries
const youssef = require('express');
const Jsoning = require('jsoning').default;
const path = require('path'); // أضفنا هذه المكتبة للتعامل مع المسارات بطلب الصفحة
const app = youssef();
const db = new Jsoning('database.json');
app.use(youssef.static('.'));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'community.html'));
});
//sign in
app.get('/save-word',async(req,res)=>{
    let word = req.query.word||"";
    let words = await db.get('words')||[]
    words.push(word)
    await db.set('words',words)
    res.json({words});
});
//add comment and display comments
app.get('/save2-word',async(req,res)=>{
    let comment = req.query.comment||"";
    let comments = await db.get('comments')||[];
    let name = req.query.user_name||""
    comments.push(`${name}-${comment}
        `)
    await db.set('comments',comments)
    res.json({comments});
});
app.listen(process.env.PORT || 3000);