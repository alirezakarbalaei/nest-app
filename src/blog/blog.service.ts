import { Injectable, NotFoundException } from '@nestjs/common';
import { BlogDto } from './dtos/blog.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Blog } from './schemas/blog.schema';
import { FilterQuery, Model } from 'mongoose';
import { sortFunction } from 'src/shared/utils/sort-util';
import { BlogQueryDto } from './dtos/blog-query.dto';

@Injectable()
export class BlogService {
  constructor(
    @InjectModel(Blog.name) private readonly blogModel: Model<Blog>,
  ) {}

  async findAll(queryParams: BlogQueryDto) {
    console.log(queryParams);

    const { page = 1, limit = 5, title, sort } = queryParams;
    const query: FilterQuery<Blog> = {};
    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }

    const sortObject = sortFunction(sort);

    const blogs = await this.blogModel
      .find(query)
      .skip(page - 1)
      .sort(sortObject)
      .select({ __v: 0 })
      .limit(limit)
      .exec();

    const count = await this.blogModel.countDocuments(query);

    return { count, blogs };
  }

  async findOne(id: string) {
    const blog = await this.blogModel.findOne({ _id: id }).exec();
    if (blog) {
      return blog;
    } else {
      throw new NotFoundException();
    }
  }

  async create(body: BlogDto) {
    const newBlog = new this.blogModel(body);
    await newBlog.save();
    return newBlog;
  }

  async update(id: string, body: BlogDto) {
    const blog = await this.findOne(id);

    blog.title = body.title;
    blog.content = body.content;
    await blog.save();
    return blog;
  }

  async delete(id: string) {
    const blog = await this.findOne(id);
    await blog.deleteOne();
  }
}
