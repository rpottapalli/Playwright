const {LoginPage} = require('./LoginPage');
const {DashboardPage} = require('./DashboardPage');

class POManager{

    constructor(page){
          this.page =page;
          this.login=new LoginPage(this.page);
          this.dashBoard = new DashboardPage(this.page);
    }

    getLoginPage(){


        return  this.login;

    }
    getDashboardPage(){

       return  this.dashBoard;

    }
    
}
module.exports={POManager};