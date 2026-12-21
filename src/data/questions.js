const { PHYSICS_QUESTIONS } = require('./questionsPhysics');
const { CHEMISTRY_QUESTIONS } = require('./questionsChemistry');
const { BOTANY_QUESTIONS } = require('./questionsBotany');
const { ZOOLOGY_QUESTIONS } = require('./questionsZoology');

const QUESTIONS_DATA = [
  ...PHYSICS_QUESTIONS,
  ...CHEMISTRY_QUESTIONS,
  ...BOTANY_QUESTIONS,
  ...ZOOLOGY_QUESTIONS,
];

module.exports = { QUESTIONS_DATA };
