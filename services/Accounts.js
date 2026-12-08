const { env } = require('./Env');

const password = env.password;

const accounts = {
  gymOwner: { login: '01700000001', name: 'Demo Fitness Gulshan', role: 'gym-owner' },
  gymOwnerUnpaid: { login: '01700000041', name: 'Pay Later Fitness', role: 'gym-owner' },
  manager: { login: 'gulshan.manager', name: 'Gulshan manager', role: 'staff' },
  frontDesk: { login: 'gulshan.desk', name: 'Gulshan front desk', role: 'staff' },
  uttaraDesk: { login: 'uttara.desk', name: 'Uttara desk', role: 'staff' },
  gymTrainer: { login: '01700000006', name: 'Arif Hossain', role: 'gym-trainer' },
  personalTrainer: { login: '01700000002', name: 'Tanvir Karim', role: 'personal-trainer' },
  personalTrainerFree: { login: '01700000012', name: 'Sara Khan', role: 'personal-trainer' },
  member: { login: '01700000003', name: 'Rafi Islam', role: 'member' },
  regularUser: { login: '01700000004', name: 'Nabila Sultana', role: 'user' },
  otherGymBanani: { login: '01700000011', name: 'Iron Base Banani', role: 'gym-owner' },
  otherGymDhanmondi: { login: '01700000021', name: 'Pulse Club Dhanmondi', role: 'gym-owner' },
  emptyGym: { login: '01750000099', name: 'Empty gym', role: 'gym-owner' },
  emptyTrainer: { login: '01760000099', name: 'Empty trainer', role: 'personal-trainer' },
  halfDoneGym: { login: '01740000071', name: 'Half-done gym profile', role: 'gym-owner' },
  halfDoneTrainer: { login: '01740000072', name: 'Half-done trainer profile', role: 'personal-trainer' },
  hiddenGym: { login: '01750000098', name: 'Hidden gym', role: 'gym-owner' },
  pausedStaff: { login: 'downgraded.desk', name: 'Paused staff', role: 'staff' },
};

const planStates = {
  free: { gym: '01741000101', trainer: '01741000201' },
  pro1: { gym: '01741000102', trainer: '01741000202' },
  pro2: { gym: '01741000103', trainer: '01741000203' },
  grace: { gym: '01741000104', trainer: '01741000204' },
  paused: { gym: '01741000105', trainer: '01741000205' },
  downFree: { gym: '01741000106', trainer: '01741000206' },
  downPro1: { gym: '01741000107', trainer: '01741000207' },
  booked: { gym: '01741000108', trainer: '01741000208' },
};

const featureOff = {
  noMembers: '01740000001',
  noBilling: '01740000021',
  noTeam: '01740000031',
  tightLimits: '01740000041',
  downgraded: '01740000051',
};

const dollar = {
  starterGym: '01742000001',
  proGym: '01742000002',
  trainerFree: '01742000003',
};

const staff = {
  pro2Manager: 'pro2.manager',
  pro2Desk: 'pro2.desk',
  graceDesk: 'grace.desk',
  pausedDesk: 'paused.desk',
  downFreeDesk: 'downfree.desk',
  downPro1Desk: 'downpro1.desk',
  bookedDesk: 'booked.desk',
};

module.exports = { password, accounts, planStates, featureOff, dollar, staff };
