import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma.service";
import { Prisma } from "@prisma/client";

@Injectable()
export class PostService{
    constructor(private prisma:PrismaService){}

    create(data : Prisma.PostCreateInput){
        return this.prisma.post.create({data})
    }

    findAll() {
        return this.prisma.post.findMany();
    }

    findOne(id: number) {
        return this.prisma.post.findUnique({
            where : {id}
        });
    }

    update(id: number, data: Prisma.PostUpdateInput){
        return this.prisma.post.update({
            where: {id},
            data
        })
    }

    remove(id: number){
        return this.prisma.post.delete({
            where: {id}
        })
    }
}