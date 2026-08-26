const Keychain = {
  getGenericPassword: jest.fn().mockResolvedValue(false),

  setGenericPassword: jest.fn().mockResolvedValue(true),

  resetGenericPassword: jest.fn().mockResolvedValue(true),
};

export default Keychain;