import { Controller, Get, Post, Patch, Delete, Param, Body } from "@nestjs/common";
import { PostService } from "./post.service";
import { Prisma } from "@prisma/client";

@Controller('posts')
export class PostController{
    constructor(private readonly postService: PostService){}

    @Post()
    create(@Body() data:Prisma.PostCreateInput){
        return this.postService.create(data)
    }

    @Get()
    getAll(){
        return this.postService.findAll()
    }

    @Get(':id')
    getOne(@Param() id: string){
        return this.postService.findOne(Number(id))
    }

    @Patch(':id')
    update(@Param() id: string, @Body() data: Prisma.PostUpdateInput){
        return this.postService.update(Number(id), data)
    }

    @Delete(':id')
    remove(@Param() id: string){
        return this.postService.remove(Number(id))
    }
}