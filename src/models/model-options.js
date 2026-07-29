const modelOptions = {
  timestamps: true,
  versionKey: false,
  toJSON: {
    virtuals: true,
    transform: (document, response) => {
      response.id = response._id;
      delete response._id;
      return response;
    },
  },
};

module.exports = modelOptions;
