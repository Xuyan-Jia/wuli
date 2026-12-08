import { bindObservationLifecycle } from './observation.js';
import './total.js';
import './geometry.js';
import { bindReflectionLifecycle } from './reflection.js';
import { bindPhaseLifecycle } from './phase.js';
import { bindMechanismLifecycle } from './mechanisms.js';
import { createSlides } from '../../../shared/components/slides.js';

// Active L4 slides only. Legacy slide initialization requires removed DOM nodes.
const deck = await createSlides();
bindMechanismLifecycle(deck);
bindPhaseLifecycle(deck);
bindReflectionLifecycle(deck);
bindObservationLifecycle(deck);
