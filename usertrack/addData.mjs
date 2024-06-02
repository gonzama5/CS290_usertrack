import { default as mongoose } from "mongoose";
import { default as User} from './models/user.mjs';

async function loadAllRecords() {
    try {
        mongoose.connect("mongodb+srv://mgonz327:gonz123@cluster0.xaomyqz.mongodb.net/usertrackDB?retryWrites=true");
        console.log('Connected to MongoDB');

        await User.deleteMany();
        console.log('Deleted existing users');

        const userList = [
            {
                name: 'USER_1',
                choice: 'no',
            },
        ];

        const userRecords = [];
        for (let item of userList) {
            const user = new User(item);
            userRecords.push(user);
            await user.save();
        }

        console.log('Loaded user records');
    } catch (error) {
        console.error('Error loading user records:', error);
    } finally {
        mongoose.disconnect();
        console.log('Disconnected from MongoDB');
    }
}

loadAllRecords();