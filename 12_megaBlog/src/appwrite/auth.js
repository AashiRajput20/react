import conf from "../conf/conf";
import {Client,Account,ID} from "appwrite";

export class AuthenticationService{
    client = new Client();
    account;

    constructor(){
        this.client
        .setEndpoint(conf.appwriteURL)
        .setProject(conf.projectID);
        this.account = new Account(this.client);
    }

    async createAccount({email,password,name}){
        try{
            const userAccount = await this.account.create(ID.unique(),email,password,name);
            if(userAccount){

            }
            else{
                return userAccount;
            }
        }
        catch(error){
            throw error;
        }
    }

    async login({email,password}){
        try{
            return await this.account.createEmailPasswordSession(email,password);
        }
        catch(error){
            throw error;
        }
    }


    async getCurrentUser(){
        try{
            return await this.account.get();
        }
        catch(error){
            throw error;
        }
    }


    async logout(){
        try{
            await this.account.deleteSessions();
        }
        catch(error){
            throw error;
        }
    }

}

const AuthService = new AuthenticationService();
export default AuthService