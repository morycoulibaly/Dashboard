import { HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

const DEFAULT_RSS_FEEDS = [
  { id: 'frandroid', name: 'Frandroid', url: 'https://www.frandroid.com/feed' },
  { id: 'phonandroid', name: 'Phonandroid', url: 'https://www.phonandroid.com/feed' },
  { id: 'clubic', name: 'Clubic', url: 'https://www.clubic.com/feed/news.rss' },
  { id: 'lesnumeriques', name: 'Les Numériques', url: 'https://www.lesnumeriques.com/rss.xml' },
];

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(createUser: CreateUserDto) {
    const { password, ...user } = createUser;
    const email = createUser.email;
    const expectedUser = await this.findOnebyEmail(email);
    if (expectedUser) {
      throw new HttpException('email already exists please change', 422);
    }

    const hashed = await bcrypt.hash(password, 10);
    const newUser = new this.userModel({ ...user, password: hashed, rssFeeds: DEFAULT_RSS_FEEDS });
    return newUser.save();
  }

  findAll() {
    return this.userModel.find();
  }

  findOne(id: string) {
    return this.userModel.findById(id);
  }

  findOnebyEmail(email: string) {
    const user = this.userModel.findOne({ email });
    return user;
  }

  async getRssFeeds(userId: string) {
    const user = await this.userModel.findById(userId).select('rssFeeds').lean();
    return user?.rssFeeds ?? DEFAULT_RSS_FEEDS;
  }

  async saveRssFeeds(userId: string, feeds: { id: string; name: string; url: string }[]) {
    const user = await this.userModel.findByIdAndUpdate(
      userId,
      { $set: { rssFeeds: feeds } },
      { new: true, runValidators: true, projection: { rssFeeds: 1 } },
    );
    return user?.rssFeeds || null;
  }
  async update(id: string, updateUser: UpdateUserDto) {
    const updateddUser = this.userModel.findByIdAndUpdate(id, updateUser, {
      new: true,
    });
    return updateddUser;
  }

  async remove(id: string) {
    await this.userModel.findByIdAndDelete(id).exec();
    return `user removes with success`;
  }

  async switchRole(id: string) {
    const user = await this.userModel.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (user.role == 'user') {
      user.role = 'admin';
    } else {
      user.role = 'user';
    }
    return user?.save();
  }
  findAdmin() {
    return this.userModel.find({ role: 'admin' });
  }
}
