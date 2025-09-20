
function createArticle(sequelize,DataTypes){
  const Article=sequelize.define('Article',{
    title: {
      type:DataTypes.STRING,
      allowNull:false},
    content:{
      type:DataTypes.STRING,
      allowNull:false},
      viewCount:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:0
      },
      slug:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
      }
  });
  return Article;
}
module .exports= createArticle