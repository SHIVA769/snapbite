import User, { IUser } from '../models/User.model';

class UserService {
  async getUserById(userId: string): Promise<IUser | null> {
    return User.findById(userId);
  }

  async updateUserRole(userId: string, newRole: string): Promise<IUser | null> {
    const allowedRoles = ['customer', 'creator', 'restaurant', 'delivery', 'admin'];
    
    if (!allowedRoles.includes(newRole)) {
      throw new Error('Invalid role');
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { role: newRole },
      { new: true, runValidators: true }
    );

    return user;
  }

  async getAllUsers(): Promise<IUser[]> {
    return User.find().select('-password');
  }
}

export default new UserService();


