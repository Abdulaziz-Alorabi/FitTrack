export const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const exercises = [
    ['Bench Press', 'Chest', 'Barbell', 'Keep feet planted and lower the bar under control.'],
    ['Incline Dumbbell Press', 'Chest', 'Dumbbells', 'Use a low incline and controlled repetitions.'],
    ['Cable Fly', 'Chest', 'Cable', 'Keep elbows slightly bent throughout.'],
    ['Lat Pulldown', 'Back', 'Cable', 'Pull toward the upper chest without swinging.'],
    ['Seated Cable Row', 'Back', 'Cable', 'Keep your torso steady and pull elbows back.'],
    ['Barbell Row', 'Back', 'Barbell', 'Hinge at the hips and keep a neutral spine.'],
    ['Shoulder Press', 'Shoulders', 'Dumbbells', 'Press overhead without excessive back arch.'],
    ['Lateral Raise', 'Shoulders', 'Dumbbells', 'Raise to shoulder height with control.'],
    ['Triceps Pushdown', 'Arms', 'Cable', 'Keep upper arms close to your sides.'],
    ['Biceps Curl', 'Arms', 'Dumbbells', 'Avoid swinging and lower slowly.'],
    ['Squat', 'Legs', 'Barbell', 'Brace your core and keep knees tracking over toes.'],
    ['Leg Press', 'Legs', 'Machine', 'Keep your lower back supported.'],
    ['Romanian Deadlift', 'Legs', 'Barbell', 'Hinge at the hips and keep the weight close.'],
    ['Calf Raise', 'Legs', 'Machine', 'Use a controlled full range of motion.'],
    ['Plank', 'Core', 'Bodyweight', 'Keep a straight line from shoulders to heels.']
];
export function today() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
}
