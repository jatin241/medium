async function up(queryInterface,Sequelize){
    await queryInterface.addColumn('Articles','viewCount',{
        type:Sequelize.INTEGER,
        allowNull:false,
        defaultValue:0,
    })
}
async function down(queryInterface,Sequelize){
    await queryInterface.removeColumn(Articles,'viewCount');
}
module.exports={up,down}

