const parseEnv = () => {
  const variables = process.env;
  Object.keys(variables).filter((key) => key.startsWith('RSS_')).forEach((key) => console.log(`${key}=${variables[key]}`));
};

parseEnv();
