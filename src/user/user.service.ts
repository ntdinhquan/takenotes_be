import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma.service";

@Injectable()
export class UserService{
    constructor(private prisma:PrismaService){}

    create(data : {name : string, email : string}){
        return this.prisma.user.create({data});
    }

    findAll(){
        return this.prisma.user.findMany({include : {posts : true}})
    }

    findOne(id:number){
        return this.prisma.user.findUnique({
            where: {id},
            include: {posts : true},
        });
    }

    update(id:number, data : {name? : string, email? : string}){
        return this.prisma.user.update({
            where : {id},
            data,
        })
    }

    delete(id:number){
        return this.prisma.user.delete({
            where : {id},
        })
    }
}