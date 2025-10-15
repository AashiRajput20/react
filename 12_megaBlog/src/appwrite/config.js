import conf from "../conf/conf";
import {Client,Databases,Storage,ID} from "appwrite";
export class databaseServices{
    client = new Client();
    databases;
    bucket;
    constructor(){
        this.client
        .setEndpoint(conf.appwriteURL)
        .setProject(conf.projectID);
        this.databases = new Databases();
        this.bucket = new Storage();
    }
    async createPost({title,slug,content,featuredImage,status,userID}){
       try{
        return await this.databases.createDocument(
             conf.appwriteURL,
        conf.collectionID,
        slug,
        {
            title,
            content,
            featuredImage,
            status,
            userID
        }
        )
       }
       catch (error){
        throw error;
       }
    }
    async updatePost(slug,{title,content,featuredImage,status}){
        try{
            return await this.databases.updateDocument(
            conf.databaseID,
            conf.collectionID,
            slug,
            {
            title,
            content,
            featuredImage,
            status,
              }
            )
        }
        catch (error){
            throw error;
        }
    }
async deletePost(slug){
    try{
        await this.databases.deleteDocument(
            conf.databaseID,
            conf.collectionID,
            slug
        )
        return true;
    }
    catch (error){
        console.log(error);
        return false;
    }
}
async getPost(){
    try{
        return await this.databases.getDocument(
            conf.databaseID,
            conf.collectionID,
            slug
        )
    }
    catch (error){
        console.log(error);
    }
}
async getPosts(myQueries = [Query.equal("status","active")]){
    try{
        return await this.databases.listDocuments(
            conf.databaseID,
            conf.collectionID,
            queries
        )
    }
    catch (error){
        console.log(error);
    }
}
async uploadfile(file){
    try{
        return await this.bucket.createFile(
            conf.bucketID,
            ID.unique(),
            file
        )
    }
    catch (error){
        console.log(error);
    }
}
async deleteFile(fileID){
    try{
         await this.bucket.deleteFile(
            conf.bucketID,
            fileID
        )
        return true;
    }
    catch (error){
        console.log(error);
    }
}
async filePreview(fileID){
    return this.bucket.getFilePreview(
        conf.bucketID,
        fileID
    )
}
}


const DBService = new databaseServices();
export default DBService