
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
  sequelize.sync()  
  .then(() => {
    console.log("All models were synchronized successfully.");
  })
  .catch(err => console.error("Error syncing DB:", err));
  return Article;
}

module .exports= createArticle

