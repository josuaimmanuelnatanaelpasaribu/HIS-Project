const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

async function seed() {
    console.log('🌱 Seeding databases...');

    // 1. Seed Auth DB (MongoDB)
    const authConn = await mongoose.createConnection('mongodb://mongo:mongo123@localhost:27017/auth_db?authSource=admin').asPromise();
    const UserSchema = new mongoose.Schema({ username: String, password: String, role: String });
    const User = authConn.model('User', UserSchema);

    await User.deleteMany({});
    const hashedPassword = await bcrypt.hash('admin123', 10);

    await User.create([
        { username: 'admin', password: hashedPassword, role: 'superadmin' },
        { username: 'ghazi', password: hashedPassword, role: 'admin' },
        { username: 'josua', password: hashedPassword, role: 'admin' }
    ]);
    console.log('✅ Auth database seeded (admin/admin123)');

    // 2. Seed Doctor DB (MongoDB)
    const medicalConn = await mongoose.createConnection('mongodb://mongo:mongo123@localhost:27017/doctor_db?authSource=admin').asPromise();
    const DoctorSchema = new mongoose.Schema({ nama: String, spesialisasi: String, jadwal: [String] });
    const Doctor = medicalConn.model('Doctor', DoctorSchema);

    await Doctor.deleteMany({});
    await Doctor.create([
        { nama: 'Dr. Jane Smith', spesialisasi: 'Kardiologi', jadwal: ['Senin 08:00', 'Rabu 10:00'] },
        { nama: 'Dr. John Doe', spesialisasi: 'Umum', jadwal: ['Setiap Hari 08:00-16:00'] },
        { nama: 'Dr. Sarah Connor', spesialisasi: 'Pediatri', jadwal: ['Selasa 09:00', 'Kamis 13:00'] },
        { nama: 'Dr. Bruce Wayne', spesialisasi: 'Psikologi', jadwal: ['Sabtu 10:00'] },
        { nama: 'Dr. Clark Kent', spesialisasi: 'Mata', jadwal: ['Senin-Jumat 08:00'] },
        { nama: 'Dr. Diana Prince', spesialisasi: 'Bedah', jadwal: ['Rabu 15:00', 'Minggu 08:00'] },
        { nama: 'Dr. Barry Allen', spesialisasi: 'Neurologi', jadwal: ['Senin 07:00'] },
        { nama: 'Dr. Arthur Curry', spesialisasi: 'THT', jadwal: ['Kamis 10:00'] },
        { nama: 'Dr. Victor Stone', spesialisasi: 'Radiologi', jadwal: ['Setiap Hari'] },
        { nama: 'Dr. Hal Jordan', spesialisasi: 'Gigi', jadwal: ['Selasa 08:00'] },
        { nama: 'Dr. Tony Stark', spesialisasi: 'Ortopedi', jadwal: ['Jumat 14:00'] },
        { nama: 'Dr. Steve Rogers', spesialisasi: 'Fisioterapi', jadwal: ['Senin-Kamis 10:00'] },
        { nama: 'Dr. Natasha Romanoff', spesialisasi: 'Dermatologi', jadwal: ['Sabtu 09:00'] },
        { nama: 'Dr. Wanda Maximoff', spesialisasi: 'Ginekologi', jadwal: ['Senin 13:00'] },
        { nama: 'Dr. Stephen Strange', spesialisasi: 'Bedah Saraf', jadwal: ['Selasa 15:00'] }
    ]);
    console.log('✅ Doctor database seeded');

    await authConn.close();
    await medicalConn.close();
    console.log('🏁 Seeding finished successfully!');
    process.exit(0);
}

seed().catch(err => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
});
