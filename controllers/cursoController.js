const Curso=require('../models/Curso');

exports.index=(req,res)=>{
    Curso.getAll((err,cursos)=>{
        if (err) {
            return res.status(500).send('error al obtener los cursos');
        }
        res.render('cursos/index',{ cursos });
    });
};
exports.nuevo=(req,res)=>{
    res.render('cursos/form',{curso:null,accion:'crear'});

};
exports.crear=(req,res)=>{
    const{nombre_curso,instructor,creditos,cupo_maximo}=req.body;
    Curso.create({ nombre_curso,instructor,creditos,cupo_maximo }, (err)=>{
        if(err){
            return res.status(500).send('error al crear el curso');

        }
        res.redirect('/cursos');
    })
}
exports.editar=(req,res)=>{
    Curso.getById(req.params.id,(err,rows)=>{
        if(err || rows.lenght === 0){
            return res.status(404).send('curso no encontrado');

        }
        res.render('cursos/form',{curso:rows[0], accion: 'editar'})
    })
}
exports.actualizar=(req,res)=>{
    const{nombre_curso,instructor,creditos,cupo_maximo}=req.body;
    Curso.update(req.params.id,{nombre_curso,instructor,creditos,cupo_maximo},(err)=>{
        if(err){
            return res.status(500).send('error al editar el curso');
        }
        res.redirect('/cursos');
    });
};
exports.eliminar=(req,res)=>{
    Curso.delete(req.params.id,(err)=>{
        if(err){
            return res.status(500).send('error al eliminar el curso');
        }
        res.redirect('/cursos');
    })
}