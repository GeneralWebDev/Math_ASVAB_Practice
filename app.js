/* ASVAB Mathematics Knowledge Practice Test - App Logic */
(function () {
  'use strict';

  // Built-in MK question bank (100 questions) so the site runs offline with no JSON file needed.
  const BUILT_IN_DATA = {"MK": [{"id": "MK001", "question": "Solve for x: 2x + 5 = 13", "choices": ["A) 3", "B) 4", "C) 5", "D) 9"], "answer": "B", "explanation": "Subtract 5 from both sides: 2x = 8. Divide by 2: x = 4."}, {"id": "MK002", "question": "Solve for x: 3x - 7 = 14", "choices": ["A) 3", "B) 5", "C) 7", "D) 21"], "answer": "C", "explanation": "Add 7 to both sides: 3x = 21. Divide by 3: x = 7."}, {"id": "MK003", "question": "Solve for x: x/4 = 9", "choices": ["A) 13", "B) 27", "C) 36", "D) 45"], "answer": "C", "explanation": "Multiply both sides by 4: x = 36."}, {"id": "MK004", "question": "Solve for x: 5x + 3 = 2x + 18", "choices": ["A) 3", "B) 5", "C) 7", "D) 15"], "answer": "B", "explanation": "Subtract 2x: 3x + 3 = 18. Subtract 3: 3x = 15. Divide by 3: x = 5."}, {"id": "MK005", "question": "Solve for x: 4(x - 2) = 20", "choices": ["A) 3", "B) 5", "C) 7", "D) 9"], "answer": "C", "explanation": "Distribute: 4x - 8 = 20. Add 8: 4x = 28. Divide by 4: x = 7."}, {"id": "MK006", "question": "Solve for x: -3x + 9 = 0", "choices": ["A) -3", "B) 0", "C) 3", "D) 9"], "answer": "C", "explanation": "Subtract 9: -3x = -9. Divide by -3: x = 3."}, {"id": "MK007", "question": "Solve for x: 2(3x + 1) = 5x + 9", "choices": ["A) 5", "B) 7", "C) 9", "D) 11"], "answer": "B", "explanation": "Distribute: 6x + 2 = 5x + 9. Subtract 5x: x + 2 = 9. Subtract 2: x = 7."}, {"id": "MK008", "question": "Solve for x: x/3 + 2 = 7", "choices": ["A) 3", "B) 9", "C) 15", "D) 21"], "answer": "C", "explanation": "Subtract 2: x/3 = 5. Multiply by 3: x = 15."}, {"id": "MK009", "question": "Solve for x: 7x - 4 = 3x + 16", "choices": ["A) 3", "B) 4", "C) 5", "D) 12"], "answer": "C", "explanation": "Subtract 3x: 4x - 4 = 16. Add 4: 4x = 20. Divide by 4: x = 5."}, {"id": "MK010", "question": "Solve for x: 6 - 2x = -4", "choices": ["A) 1", "B) 3", "C) 5", "D) 10"], "answer": "C", "explanation": "Subtract 6: -2x = -10. Divide by -2: x = 5."}, {"id": "MK011", "question": "What is the slope of the line through (1, 3) and (4, 9)?", "choices": ["A) 1", "B) 2", "C) 3", "D) 6"], "answer": "B", "explanation": "Slope = (9 - 3)/(4 - 1) = 6/3 = 2."}, {"id": "MK012", "question": "What is the y-intercept of y = 3x - 5?", "choices": ["A) -5", "B) -3", "C) 3", "D) 5"], "answer": "A", "explanation": "In y = mx + b, the y-intercept is b, so b = -5."}, {"id": "MK013", "question": "Simplify: 3x + 4x - 2x", "choices": ["A) 3x", "B) 5x", "C) 7x", "D) 9x"], "answer": "B", "explanation": "Combine like terms: (3 + 4 - 2)x = 5x."}, {"id": "MK014", "question": "Simplify: 2(3x + 4) - 5x", "choices": ["A) x + 4", "B) x + 8", "C) 11x + 4", "D) 11x + 8"], "answer": "B", "explanation": "Distribute: 6x + 8 - 5x = x + 8."}, {"id": "MK015", "question": "What is the area of a rectangle with length 8 and width 5?", "choices": ["A) 13", "B) 26", "C) 40", "D) 80"], "answer": "C", "explanation": "Area = length × width = 8 × 5 = 40."}, {"id": "MK016", "question": "What is the perimeter of a square with side length 6?", "choices": ["A) 12", "B) 24", "C) 36", "D) 48"], "answer": "B", "explanation": "Perimeter = 4 × side = 4 × 6 = 24."}, {"id": "MK017", "question": "What is the area of a triangle with base 10 and height 6?", "choices": ["A) 16", "B) 30", "C) 60", "D) 120"], "answer": "B", "explanation": "Area = (1/2)bh = (1/2)(10)(6) = 30."}, {"id": "MK018", "question": "Simplify: x^3 * x^4", "choices": ["A) x^7", "B) x^12", "C) x^1", "D) 2x^7"], "answer": "A", "explanation": "When multiplying like bases, add exponents: 3 + 4 = 7."}, {"id": "MK019", "question": "Simplify: x^5 / x^2", "choices": ["A) x^2.5", "B) x^3", "C) x^7", "D) x^10"], "answer": "B", "explanation": "When dividing like bases, subtract exponents: 5 - 2 = 3."}, {"id": "MK020", "question": "What is 3^0?", "choices": ["A) 0", "B) 1", "C) 3", "D) 9"], "answer": "B", "explanation": "Any nonzero number raised to the 0 power equals 1."}, {"id": "MK021", "question": "What is 2^(-3)?", "choices": ["A) -8", "B) -6", "C) 1/8", "D) 1/6"], "answer": "C", "explanation": "A negative exponent means reciprocal: 2^(-3) = 1/2^3 = 1/8."}, {"id": "MK022", "question": "Expand: (x + 3)(x + 5)", "choices": ["A) x^2 + 8x + 15", "B) x^2 + 15x + 8", "C) x^2 + 8x + 8", "D) x^2 + 2x + 15"], "answer": "A", "explanation": "FOIL: x^2 + 5x + 3x + 15 = x^2 + 8x + 15."}, {"id": "MK023", "question": "Factor: x^2 + 7x + 12", "choices": ["A) (x + 2)(x + 6)", "B) (x + 3)(x + 4)", "C) (x + 1)(x + 12)", "D) (x + 4)(x + 5)"], "answer": "B", "explanation": "Find two numbers that multiply to 12 and add to 7: 3 and 4."}, {"id": "MK024", "question": "Factor: x^2 - 9", "choices": ["A) (x - 3)(x - 3)", "B) (x + 9)(x - 1)", "C) (x + 3)(x - 3)", "D) (x - 9)(x + 1)"], "answer": "C", "explanation": "Difference of squares: x^2 - 9 = (x + 3)(x - 3)."}, {"id": "MK025", "question": "What is the GCF of 12x^3 and 18x^2?", "choices": ["A) 3x", "B) 6x", "C) 6x^2", "D) 36x^3"], "answer": "C", "explanation": "GCF of 12 and 18 is 6; lowest power of x is x^2. GCF = 6x^2."}, {"id": "MK026", "question": "Solve: 2x + 3 > 11", "choices": ["A) x > 4", "B) x > 7", "C) x < 4", "D) x < 7"], "answer": "A", "explanation": "Subtract 3: 2x > 8. Divide by 2: x > 4."}, {"id": "MK027", "question": "Solve: -4x < 20", "choices": ["A) x < -5", "B) x > -5", "C) x < 5", "D) x > 5"], "answer": "B", "explanation": "Divide by -4 and flip the inequality: x > -5."}, {"id": "MK028", "question": "What is the circumference of a circle with radius 7? (Use pi = 22/7)", "choices": ["A) 22", "B) 44", "C) 154", "D) 308"], "answer": "B", "explanation": "C = 2πr = 2 × (22/7) × 7 = 44."}, {"id": "MK029", "question": "What is the area of a circle with radius 5? (Use pi = 3.14)", "choices": ["A) 15.7", "B) 31.4", "C) 78.5", "D) 314"], "answer": "C", "explanation": "A = πr^2 = 3.14 × 25 = 78.5."}, {"id": "MK030", "question": "Two angles are supplementary. One measures 65 degrees. What is the other?", "choices": ["A) 95", "B) 105", "C) 115", "D) 125"], "answer": "C", "explanation": "Supplementary angles sum to 180: 180 - 65 = 115."}, {"id": "MK031", "question": "Two angles are complementary. One measures 37 degrees. What is the other?", "choices": ["A) 43", "B) 53", "C) 63", "D) 143"], "answer": "B", "explanation": "Complementary angles sum to 90: 90 - 37 = 53."}, {"id": "MK032", "question": "What is the volume of a box with length 4, width 3, and height 5?", "choices": ["A) 12", "B) 20", "C) 60", "D) 120"], "answer": "C", "explanation": "Volume = l × w × h = 4 × 3 × 5 = 60."}, {"id": "MK033", "question": "A triangle has angles of 45 and 75 degrees. What is the third angle?", "choices": ["A) 30", "B) 60", "C) 90", "D) 120"], "answer": "B", "explanation": "Angles in a triangle sum to 180: 180 - 45 - 75 = 60."}, {"id": "MK034", "question": "Find the hypotenuse of a right triangle with legs 3 and 4.", "choices": ["A) 5", "B) 6", "C) 7", "D) 12"], "answer": "A", "explanation": "c = √(3^2 + 4^2) = √(9 + 16) = √25 = 5."}, {"id": "MK035", "question": "A right triangle has hypotenuse 13 and one leg 5. Find the other leg.", "choices": ["A) 8", "B) 10", "C) 12", "D) 18"], "answer": "C", "explanation": "Other leg = √(13^2 - 5^2) = √(169 - 25) = √144 = 12."}, {"id": "MK036", "question": "Simplify: (2x^3)^2", "choices": ["A) 2x^6", "B) 4x^5", "C) 4x^6", "D) 2x^9"], "answer": "C", "explanation": "(2^2)(x^(3·2)) = 4x^6."}, {"id": "MK037", "question": "Solve: x^2 = 49", "choices": ["A) 7 only", "B) -7 only", "C) 7 and -7", "D) 24.5"], "answer": "C", "explanation": "Taking the square root gives x = 7 or x = -7."}, {"id": "MK038", "question": "What is the slope of a horizontal line?", "choices": ["A) 0", "B) 1", "C) -1", "D) Undefined"], "answer": "A", "explanation": "A horizontal line has zero rise, so its slope is 0."}, {"id": "MK039", "question": "What is the slope of a vertical line?", "choices": ["A) 0", "B) 1", "C) -1", "D) Undefined"], "answer": "D", "explanation": "A vertical line has zero run, so its slope is undefined."}, {"id": "MK040", "question": "Two similar triangles have sides 3, 4, 5 and the shortest side of the second is 6. What is its longest side?", "choices": ["A) 8", "B) 10", "C) 12", "D) 15"], "answer": "B", "explanation": "Scale factor = 6/3 = 2. Longest side = 5 × 2 = 10."}, {"id": "MK041", "question": "Solve the system: x + y = 10 and x - y = 4. What is x?", "choices": ["A) 3", "B) 5", "C) 7", "D) 10"], "answer": "C", "explanation": "Add the equations: 2x = 14, so x = 7."}, {"id": "MK042", "question": "Solve the system: x + y = 10 and x - y = 4. What is y?", "choices": ["A) 2", "B) 3", "C) 4", "D) 6"], "answer": "B", "explanation": "With x = 7, use x + y = 10: 7 + y = 10, so y = 3."}, {"id": "MK043", "question": "Solve the system: 2x + y = 11 and x - y = 1. What is x?", "choices": ["A) 2", "B) 3", "C) 4", "D) 5"], "answer": "C", "explanation": "Add the equations: 3x = 12, so x = 4."}, {"id": "MK044", "question": "What is the distance between (0, 0) and (3, 4)?", "choices": ["A) 5", "B) 6", "C) 7", "D) 25"], "answer": "A", "explanation": "Distance = √(3^2 + 4^2) = √25 = 5."}, {"id": "MK045", "question": "Simplify: 5^2 * 5^3", "choices": ["A) 5^5", "B) 5^6", "C) 25^5", "D) 25^6"], "answer": "A", "explanation": "Add exponents for the same base: 2 + 3 = 5, so 5^5."}, {"id": "MK046", "question": "Simplify: (x^2 * y^3)^2", "choices": ["A) x^4 * y^5", "B) x^4 * y^6", "C) x^2 * y^6", "D) x^4 * y^9"], "answer": "B", "explanation": "(x^2)^2 = x^4 and (y^3)^2 = y^6."}, {"id": "MK047", "question": "What is the volume of a cylinder with radius 3 and height 10? (Use pi = 3.14)", "choices": ["A) 94.2", "B) 188.4", "C) 282.6", "D) 283.5"], "answer": "C", "explanation": "V = πr^2h = 3.14 × 9 × 10 = 282.6."}, {"id": "MK048", "question": "Factor out the GCF: 8x^2 + 12x", "choices": ["A) 2x(4x + 6)", "B) 4(2x^2 + 3x)", "C) 4x(2x + 3)", "D) 8x(x + 12)"], "answer": "C", "explanation": "GCF is 4x, so 8x^2 + 12x = 4x(2x + 3)."}, {"id": "MK049", "question": "Expand: (x - 4)(x + 4)", "choices": ["A) x^2 - 16", "B) x^2 + 16", "C) x^2 - 8x - 16", "D) x^2 - 8x + 16"], "answer": "A", "explanation": "Difference of squares: (x - 4)(x + 4) = x^2 - 16."}, {"id": "MK050", "question": "Solve for x: 3(x + 2) = 2(x + 5)", "choices": ["A) 2", "B) 4", "C) 6", "D) 8"], "answer": "B", "explanation": "3x + 6 = 2x + 10 ⇒ x + 6 = 10 ⇒ x = 4."}, {"id": "MK051", "question": "Solve for x: 5(2x - 1) = 3(2x + 3)", "choices": ["A) 2", "B) 3.5", "C) 4", "D) 7"], "answer": "B", "explanation": "10x - 5 = 6x + 9 ⇒ 4x = 14 ⇒ x = 3.5."}, {"id": "MK052", "question": "What is the perimeter of a rectangle with length 12 and width 7?", "choices": ["A) 19", "B) 38", "C) 84", "D) 168"], "answer": "B", "explanation": "P = 2(l + w) = 2(12 + 7) = 38."}, {"id": "MK053", "question": "Simplify: 4x^2 - 3x + 2x^2 + 5x", "choices": ["A) 6x^2 + 2x", "B) 6x^2 - 2x", "C) 2x^2 + 8x", "D) 6x^2 + 8x"], "answer": "A", "explanation": "Combine like terms: (4x^2 + 2x^2) + (-3x + 5x) = 6x^2 + 2x."}, {"id": "MK054", "question": "Solve for x: x/5 - 3 = 1", "choices": ["A) 4", "B) 10", "C) 15", "D) 20"], "answer": "D", "explanation": "Add 3: x/5 = 4. Multiply by 5: x = 20."}, {"id": "MK055", "question": "What is the area of a square with side 9?", "choices": ["A) 18", "B) 36", "C) 81", "D) 162"], "answer": "C", "explanation": "Area = side^2 = 9^2 = 81."}, {"id": "MK056", "question": "Simplify: (3^2)^3", "choices": ["A) 3^5", "B) 3^6", "C) 9^3", "D) 3^8"], "answer": "B", "explanation": "Power to a power: multiply exponents (2 × 3) = 6, so 3^6."}, {"id": "MK057", "question": "Expand: (2x + 3)(x - 1)", "choices": ["A) 2x^2 + x - 3", "B) 2x^2 - x - 3", "C) 2x^2 + 5x - 3", "D) 2x^2 - 5x - 3"], "answer": "A", "explanation": "FOIL: 2x^2 - 2x + 3x - 3 = 2x^2 + x - 3."}, {"id": "MK058", "question": "Factor: x^2 - 5x + 6", "choices": ["A) (x - 1)(x - 6)", "B) (x - 2)(x - 3)", "C) (x + 2)(x + 3)", "D) (x - 1)(x + 6)"], "answer": "B", "explanation": "Numbers that multiply to 6 and add to -5 are -2 and -3."}, {"id": "MK059", "question": "A line has slope 2 and passes through (0, -3). What is its equation?", "choices": ["A) y = 2x + 3", "B) y = 2x - 3", "C) y = -3x + 2", "D) y = -2x - 3"], "answer": "B", "explanation": "Using y = mx + b with m = 2 and b = -3 gives y = 2x - 3."}, {"id": "MK060", "question": "Solve: 3x - 5 >= 10", "choices": ["A) x >= 3", "B) x >= 5", "C) x <= 5", "D) x >= 15"], "answer": "B", "explanation": "Add 5: 3x >= 15. Divide by 3: x >= 5."}, {"id": "MK061", "question": "What is the value of 4^(1/2)?", "choices": ["A) 2", "B) 4", "C) 8", "D) 16"], "answer": "A", "explanation": "4^(1/2) is the square root of 4, which is 2."}, {"id": "MK062", "question": "Simplify: 6x^2 / (2x)", "choices": ["A) 3x", "B) 3x^2", "C) 4x", "D) 12x^3"], "answer": "A", "explanation": "6/2 = 3 and x^2/x = x, so the result is 3x."}, {"id": "MK063", "question": "What is the perimeter of a triangle with sides 5, 7, and 10?", "choices": ["A) 12", "B) 22", "C) 35", "D) 50"], "answer": "B", "explanation": "Perimeter is the sum: 5 + 7 + 10 = 22."}, {"id": "MK064", "question": "If a rectangle has area 48 and width 6, what is its length?", "choices": ["A) 6", "B) 8", "C) 12", "D) 42"], "answer": "B", "explanation": "Area = lw, so l = 48/6 = 8."}, {"id": "MK065", "question": "Solve for y: 2y + 3x = 12 when x = 2", "choices": ["A) 2", "B) 3", "C) 4", "D) 6"], "answer": "B", "explanation": "Substitute x = 2: 2y + 6 = 12 ⇒ 2y = 6 ⇒ y = 3."}, {"id": "MK066", "question": "What is the slope of the line 2x + 4y = 8?", "choices": ["A) -2", "B) -1/2", "C) 1/2", "D) 2"], "answer": "B", "explanation": "Solve for y: 4y = -2x + 8 ⇒ y = (-1/2)x + 2, so slope is -1/2."}, {"id": "MK067", "question": "Simplify: (5x^2)(3x^3)", "choices": ["A) 8x^5", "B) 8x^6", "C) 15x^5", "D) 15x^6"], "answer": "C", "explanation": "5·3 = 15 and x^(2+3) = x^5, so 15x^5."}, {"id": "MK068", "question": "A right triangle has legs 6 and 8. What is the hypotenuse?", "choices": ["A) 10", "B) 12", "C) 14", "D) 48"], "answer": "A", "explanation": "c = √(6^2 + 8^2) = √(36 + 64) = √100 = 10."}, {"id": "MK069", "question": "What angle is formed by the hands of a clock at 3 o'clock?", "choices": ["A) 30°", "B) 60°", "C) 90°", "D) 120°"], "answer": "C", "explanation": "At 3:00, the hands form a right angle of 90°."}, {"id": "MK070", "question": "If an angle measures 130 degrees, what is its supplement?", "choices": ["A) 40°", "B) 50°", "C) 60°", "D) 130°"], "answer": "B", "explanation": "Supplementary angles sum to 180: 180 - 130 = 50."}, {"id": "MK071", "question": "Solve the system: 3x + y = 7 and x + y = 3. What is x?", "choices": ["A) 1", "B) 2", "C) 3", "D) 4"], "answer": "B", "explanation": "Subtract the second equation from the first: 2x = 4, so x = 2."}, {"id": "MK072", "question": "If a map scale is 1 inch = 50 miles, how many miles are represented by 3.5 inches?", "choices": ["A) 150", "B) 175", "C) 200", "D) 350"], "answer": "B", "explanation": "3.5 × 50 = 175 miles."}, {"id": "MK073", "question": "What is 5^(-2)?", "choices": ["A) -25", "B) -10", "C) 1/10", "D) 1/25"], "answer": "D", "explanation": "5^(-2) = 1/5^2 = 1/25."}, {"id": "MK074", "question": "Expand: (x + 6)^2", "choices": ["A) x^2 + 36", "B) x^2 + 6x + 36", "C) x^2 + 12x + 36", "D) x^2 + 12x + 12"], "answer": "C", "explanation": "(x + 6)^2 = x^2 + 2(6)x + 36 = x^2 + 12x + 36."}, {"id": "MK075", "question": "Factor: x^2 + 2x - 15", "choices": ["A) (x + 3)(x - 5)", "B) (x - 3)(x + 5)", "C) (x + 1)(x - 15)", "D) (x - 1)(x + 15)"], "answer": "B", "explanation": "Numbers that multiply to -15 and add to 2 are -3 and 5."}, {"id": "MK076", "question": "Solve: -2x + 7 > 13", "choices": ["A) x > 3", "B) x < 3", "C) x > -3", "D) x < -3"], "answer": "D", "explanation": "Subtract 7: -2x > 6. Divide by -2 and flip: x < -3."}, {"id": "MK077", "question": "What is the area of a trapezoid with bases 6 and 10 and height 4?", "choices": ["A) 24", "B) 32", "C) 40", "D) 64"], "answer": "B", "explanation": "A = (1/2)(b1 + b2)h = (1/2)(6 + 10)(4) = 32."}, {"id": "MK078", "question": "A line passes through (2, 5) and (6, 13). What is its slope?", "choices": ["A) 1", "B) 2", "C) 4", "D) 8"], "answer": "B", "explanation": "Slope = (13 - 5)/(6 - 2) = 8/4 = 2."}, {"id": "MK079", "question": "Simplify: 3(2x - 4) + 2(x + 5)", "choices": ["A) 8x - 2", "B) 8x + 2", "C) 8x - 22", "D) 5x - 2"], "answer": "A", "explanation": "6x - 12 + 2x + 10 = 8x - 2."}, {"id": "MK080", "question": "What is the volume of a cube with side length 5?", "choices": ["A) 15", "B) 25", "C) 75", "D) 125"], "answer": "D", "explanation": "Volume = side^3 = 5^3 = 125."}, {"id": "MK081", "question": "Solve for x: 7(x - 2) = 3x + 10", "choices": ["A) 4", "B) 5", "C) 6", "D) 7"], "answer": "C", "explanation": "Distribute: 7x - 14 = 3x + 10. Subtract 3x: 4x - 14 = 10. Add 14: 4x = 24. Divide by 4: x = 6."}, {"id": "MK082", "question": "Solve for x: 2x/3 = 10", "choices": ["A) 10", "B) 12", "C) 15", "D) 30"], "answer": "C", "explanation": "Multiply both sides by 3: 2x = 30. Divide by 2: x = 15."}, {"id": "MK083", "question": "Simplify: 9x - 4(2x - 3)", "choices": ["A) x - 12", "B) x + 12", "C) 17x - 12", "D) 17x + 12"], "answer": "B", "explanation": "Distribute: 9x - (8x - 12) = 9x - 8x + 12 = x + 12."}, {"id": "MK084", "question": "Expand: (x - 2)(x - 9)", "choices": ["A) x^2 - 11x + 18", "B) x^2 - 7x - 18", "C) x^2 + 11x + 18", "D) x^2 - 18x + 11"], "answer": "A", "explanation": "FOIL: x^2 - 9x - 2x + 18 = x^2 - 11x + 18."}, {"id": "MK085", "question": "Factor: x^2 - 11x + 24", "choices": ["A) (x - 8)(x - 3)", "B) (x - 12)(x + 2)", "C) (x - 6)(x - 4)", "D) (x + 8)(x + 3)"], "answer": "A", "explanation": "Numbers that multiply to 24 and add to -11 are -8 and -3."}, {"id": "MK086", "question": "Solve: 5x + 2 <= 17", "choices": ["A) x <= 3", "B) x <= 5", "C) x >= 3", "D) x >= 5"], "answer": "A", "explanation": "Subtract 2: 5x <= 15. Divide by 5: x <= 3."}, {"id": "MK087", "question": "Simplify: (x^4)(x^-2)", "choices": ["A) x^6", "B) x^2", "C) x^-6", "D) 1/x^6"], "answer": "B", "explanation": "Add exponents: 4 + (-2) = 2, so x^2."}, {"id": "MK088", "question": "Simplify: (3x^2y)(2xy^3)", "choices": ["A) 5x^3y^4", "B) 6x^3y^4", "C) 6x^2y^3", "D) 6x^3y^3"], "answer": "B", "explanation": "3·2 = 6; x^(2+1)=x^3; y^(1+3)=y^4."}, {"id": "MK089", "question": "If 3x - 2y = 12 and y = 3, what is x?", "choices": ["A) 4", "B) 5", "C) 6", "D) 7"], "answer": "C", "explanation": "Substitute y = 3: 3x - 6 = 12 ⇒ 3x = 18 ⇒ x = 6."}, {"id": "MK090", "question": "A rectangle has perimeter 54. If the length is 16, what is the width?", "choices": ["A) 5", "B) 8", "C) 11", "D) 19"], "answer": "C", "explanation": "2(L+W)=54 ⇒ L+W=27. With L=16, W=11."}, {"id": "MK091", "question": "What is the area of a circle with diameter 12? (Use pi = 3.14)", "choices": ["A) 37.68", "B) 113.04", "C) 452.16", "D) 150.72"], "answer": "B", "explanation": "Diameter 12 ⇒ radius 6. Area = 3.14 × 6^2 = 3.14 × 36 = 113.04."}, {"id": "MK092", "question": "A triangle has base 14 and area 49. What is its height?", "choices": ["A) 3.5", "B) 7", "C) 14", "D) 28"], "answer": "B", "explanation": "49 = (1/2)(14)h = 7h ⇒ h = 7."}, {"id": "MK093", "question": "What is the slope of the line y = -3x + 8?", "choices": ["A) -3", "B) -1/3", "C) 3", "D) 8"], "answer": "A", "explanation": "In y = mx + b, the slope is m = -3."}, {"id": "MK094", "question": "Solve the system: x + 2y = 14 and x = 4. What is y?", "choices": ["A) 3", "B) 4", "C) 5", "D) 10"], "answer": "C", "explanation": "Substitute x = 4: 4 + 2y = 14 ⇒ 2y = 10 ⇒ y = 5."}, {"id": "MK095", "question": "A right triangle has legs 9 and 12. What is the hypotenuse?", "choices": ["A) 13", "B) 15", "C) 18", "D) 21"], "answer": "B", "explanation": "c = √(9^2 + 12^2) = √(81 + 144) = √225 = 15."}, {"id": "MK096", "question": "Solve for x: x^2 - 16 = 0", "choices": ["A) x = 4 only", "B) x = -4 only", "C) x = 4 or -4", "D) x = 16"], "answer": "C", "explanation": "x^2 = 16, so x = 4 or x = -4."}, {"id": "MK097", "question": "Simplify: (x^3y^-2)/(x^-1y^4)", "choices": ["A) x^2/y^6", "B) x^4/y^6", "C) x^2y^2", "D) x^4y^2"], "answer": "B", "explanation": "x^(3-(-1)) = x^4 and y^((-2)-4) = y^-6 = 1/y^6."}, {"id": "MK098", "question": "Two parallel lines are cut by a transversal. If one corresponding angle is 118°, what is the measure of the corresponding angle on the other line?", "choices": ["A) 62°", "B) 118°", "C) 180°", "D) 236°"], "answer": "B", "explanation": "Corresponding angles are equal when lines are parallel, so it is 118°."}, {"id": "MK099", "question": "A rectangular prism has dimensions 8 by 5 by 3. What is its volume?", "choices": ["A) 16", "B) 40", "C) 120", "D) 240"], "answer": "C", "explanation": "Volume = 8 × 5 × 3 = 120."}, {"id": "MK100", "question": "Solve for x: 4x - 3 = 2x + 9", "choices": ["A) 3", "B) 4", "C) 6", "D) 12"], "answer": "C", "explanation": "Subtract 2x: 2x - 3 = 9. Add 3: 2x = 12. Divide by 2: x = 6."}]};


  /* ---- State ---- */
  let questions = [];
  let userAnswers = [];
  let currentIndex = 0;
  let testStarted = false;
  let testGraded = false;

  /* ---- DOM refs ---- */
  const startScreen   = document.getElementById('start-screen');
  const quizScreen    = document.getElementById('quiz-screen');
  const resultsScreen = document.getElementById('results-screen');

  const beginBtn      = document.getElementById('begin-btn');
  const prevBtn       = document.getElementById('prev-btn');
  const nextBtn       = document.getElementById('next-btn');
  const submitBtn     = document.getElementById('submit-btn');
  const retakeBtn     = document.getElementById('retake-btn');

  const questionNum   = document.getElementById('question-num');
  const questionText  = document.getElementById('question-text');
  const optionsDiv    = document.getElementById('options');
  const progressBar   = document.getElementById('progress-bar');
  const scoreDisplay  = document.getElementById('score-display');
  const reviewDiv     = document.getElementById('review');

  const jsonFileInput = document.getElementById('json-file');
  const loadStatus    = document.getElementById('load-status');

  /* ---- Screen helpers (uses .hidden class, not inline display) ---- */
  function showScreen(screen) {
    [startScreen, quizScreen, resultsScreen].forEach(function (el) {
      if (!el) return;
      el.classList.add('hidden');
    });
    screen.classList.remove('hidden');
  }

  function setStatus(msg) {
    if (!loadStatus) return;
    loadStatus.textContent = msg || '';
  }

  /* ---- Load questions ---- */
  function normalizeQuestions(data) {
    if (Array.isArray(data)) return data;
    if (data && data.MK && Array.isArray(data.MK)) return data.MK;
    if (data && data.questions && Array.isArray(data.questions)) return data.questions;

    if (data && typeof data === 'object') {
      var keys = Object.keys(data);
      for (var i = 0; i < keys.length; i++) {
        if (Array.isArray(data[keys[i]])) return data[keys[i]];
      }
    }
    return [];
  }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function initQuestions(qs) {
    questions = shuffle(qs.slice());
    userAnswers = new Array(questions.length).fill(null);
    currentIndex = 0;
    testStarted = false;
    testGraded = false;
    setStatus('Loaded ' + questions.length + ' questions.');
  }

  function loadQuestionsViaFetch() {
    fetch('./MK_100.json')
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        var qs = normalizeQuestions(data);
        if (!qs.length) throw new Error('No questions found in JSON.');
        initQuestions(qs);
      })
      .catch(function (err) {
        console.error(err);
        setStatus('Could not auto-load MK_100.json. Use the file picker above, or run a local server.');
      });
  }

  function loadQuestionsFromFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(String(reader.result || ''));
          var qs = normalizeQuestions(data);
          if (!qs.length) throw new Error('No questions found in JSON.');
          resolve(qs);
        } catch (e) {
          reject(e);
        }
      };
      reader.onerror = function () { reject(new Error('Failed to read file.')); };
      reader.readAsText(file);
    });
  }

  /* ---- Question field helpers ---- */
  function getCorrectAnswer(q) {
    return (q.answer || q.correct_answer || q.correctAnswer || '').toString().trim().toUpperCase();
  }
  function getChoices(q) {
    return q.choices || q.options || [];
  }
  function getQuestionText(q) {
    return q.question || q.text || q.prompt || '';
  }
  function getExplanation(q) {
    return q.explanation || q.explain || '';
  }

  function choiceLetter(choiceStr) {
    var m = String(choiceStr).match(/^([A-Da-d])\)/);
    return m ? m[1].toUpperCase() : '';
  }

  /* ---- Render ---- */
  function updateNavButtons() {
    var total = questions.length;
    prevBtn.disabled = currentIndex === 0;

    var onLast = currentIndex === total - 1;
    nextBtn.classList.toggle('hidden', onLast);
    submitBtn.classList.toggle('hidden', !onLast);
  }

  function renderQuestion() {
    var q = questions[currentIndex];
    var total = questions.length;

    questionNum.textContent = 'Question ' + (currentIndex + 1) + ' of ' + total;
    questionText.textContent = getQuestionText(q);

    if (progressBar) {
      var pct = ((currentIndex + 1) / total) * 100;
      progressBar.style.width = pct + '%';
    }

    optionsDiv.innerHTML = '';
    var choices = getChoices(q);

    choices.forEach(function (choice, idx) {
      var btn = document.createElement('button');
      btn.className = 'btn btn-option';
      btn.type = 'button';

      var letterLabel = document.createElement('span');
      letterLabel.className = 'choice-label';

      var letter = choiceLetter(choice);
      if (!letter) {
        var letters = ['A', 'B', 'C', 'D'];
        letter = letters[idx] || '';
      }
      letterLabel.textContent = letter + ')';
      btn.appendChild(letterLabel);

      var raw = String(choice);
      var text = raw.includes(')') ? raw.split(')').slice(1).join(')').trim() : raw;
      btn.appendChild(document.createTextNode(' ' + text));

      if (userAnswers[currentIndex] === idx) {
        btn.classList.add('selected');
      }

      btn.addEventListener('click', function () {
        selectAnswer(idx);
      });

      optionsDiv.appendChild(btn);
    });

    updateNavButtons();
  }

  function selectAnswer(idx) {
    userAnswers[currentIndex] = idx;
    var btns = optionsDiv.querySelectorAll('.btn-option');
    btns.forEach(function (b, i) {
      b.classList.toggle('selected', i === idx);
    });
  }

  /* ---- Navigation ---- */
  function goNext() {
    if (currentIndex < questions.length - 1) {
      currentIndex++;
      renderQuestion();
    }
  }
  function goPrev() {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  }

  /* ---- Grading ---- */
  function gradeTest() {
    var unanswered = userAnswers.filter(function (a) { return a === null; }).length;
    if (unanswered > 0) {
      var proceed = confirm('You have ' + unanswered + ' unanswered question(s). Submit anyway?');
      if (!proceed) return;
    }

    testGraded = true;
    var correct = 0;
    var total = questions.length;

    questions.forEach(function (q, i) {
      var correctAns = getCorrectAnswer(q);
      var choices = getChoices(q);
      var selectedIdx = userAnswers[i];
      var selectedLetter = '';

      if (selectedIdx !== null && selectedIdx >= 0 && selectedIdx < choices.length) {
        var extracted = choiceLetter(choices[selectedIdx]);
        if (extracted) {
          selectedLetter = extracted;
        } else {
          selectedLetter = (['A', 'B', 'C', 'D'][selectedIdx] || '');
        }
      }

      if (selectedLetter === correctAns) correct++;
    });

    var pct = Math.round((correct / total) * 100);
    showResults(correct, total, pct);
  }

  function escapeHTML(str) {
    var d = document.createElement('div');
    d.appendChild(document.createTextNode(String(str)));
    return d.innerHTML;
  }

  function getGradeMessage(pct) {
    if (pct >= 90) return 'Excellent! Outstanding performance!';
    if (pct >= 80) return 'Great job! Well above average.';
    if (pct >= 70) return 'Good work! Solid understanding.';
    if (pct >= 60) return 'Not bad. A bit more study will help.';
    return 'Keep practicing. Review the material and try again.';
  }

  function showResults(correct, total, pct) {
    showScreen(resultsScreen);

    scoreDisplay.innerHTML =
      '<p class="score-text">' + correct + ' / ' + total + '</p>' +
      '<p class="percentage-text">' + pct + '%</p>' +
      '<p>' + escapeHTML(getGradeMessage(pct)) + '</p>';

    if (reviewDiv) {
      reviewDiv.innerHTML = '<h2>Answer Review</h2>';

      questions.forEach(function (q, i) {
        var correctAns = getCorrectAnswer(q);
        var choices = getChoices(q);
        var selectedIdx = userAnswers[i];
        var selectedLetter = '';
        var selectedText = 'No answer';

        if (selectedIdx !== null && selectedIdx >= 0 && selectedIdx < choices.length) {
          selectedText = choices[selectedIdx];
          var extracted = choiceLetter(choices[selectedIdx]);
          selectedLetter = extracted ? extracted : (['A', 'B', 'C', 'D'][selectedIdx] || '');
        }

        var isCorrect = selectedLetter === correctAns;

        var correctChoiceText = correctAns;
        for (var c = 0; c < choices.length; c++) {
          if (choiceLetter(choices[c]) === correctAns) {
            correctChoiceText = choices[c];
            break;
          }
        }

        var div = document.createElement('div');
        div.className = 'review-item ' + (isCorrect ? 'review-correct' : 'review-wrong');

        var html = '<p><strong>Q' + (i + 1) + ':</strong> ' + escapeHTML(getQuestionText(q)) + '</p>';
        html += '<p>Your answer: <span class="' + (isCorrect ? 'correct-text' : 'wrong-text') + '">' + escapeHTML(selectedText) + '</span></p>';
        if (!isCorrect) {
          html += '<p>Correct answer: <span class="correct-text">' + escapeHTML(correctChoiceText) + '</span></p>';
        }
        var explanation = getExplanation(q);
        if (explanation) {
          html += '<p class="explanation"><em>' + escapeHTML(explanation) + '</em></p>';
        }

        div.innerHTML = html;
        reviewDiv.appendChild(div);
      });
    }
  }

  /* ---- Start / Retake ---- */
  function beginTest() {
    if (questions.length === 0) {
      alert('Questions are not loaded yet. Use the file picker, or run a local server so MK_100.json can load.');
      return;
    }
    testStarted = true;
    testGraded = false;
    currentIndex = 0;
    userAnswers = new Array(questions.length).fill(null);
    showScreen(quizScreen);
    renderQuestion();
  }

  function retakeTest() {
    initQuestions(questions);
    testStarted = true;
    showScreen(quizScreen);
    renderQuestion();
  }

  /* ---- Event listeners ---- */
  if (beginBtn) beginBtn.addEventListener('click', beginTest);
  if (prevBtn) prevBtn.addEventListener('click', goPrev);
  if (nextBtn) nextBtn.addEventListener('click', goNext);
  if (submitBtn) submitBtn.addEventListener('click', gradeTest);
  if (retakeBtn) retakeBtn.addEventListener('click', retakeTest);

  if (jsonFileInput) {
    jsonFileInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      setStatus('Loading ' + file.name + '...');
      loadQuestionsFromFile(file)
        .then(function (qs) { initQuestions(qs); })
        .catch(function (err) {
          console.error(err);
          alert('Could not load JSON file: ' + err.message);
          setStatus('Failed to load ' + file.name + '.');
        });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!testStarted || testGraded) return;
    if (quizScreen.classList.contains('hidden')) return;

    if (e.key === 'ArrowRight' || e.key === 'n') goNext();
    if (e.key === 'ArrowLeft'  || e.key === 'p') goPrev();
    if (e.key === '1') selectAnswer(0);
    if (e.key === '2') selectAnswer(1);
    if (e.key === '3') selectAnswer(2);
    if (e.key === '4') selectAnswer(3);
  });

  /* ---- Init ---- */
  showScreen(startScreen);
  setStatus('Loading questions...');
  try {
    var qs0 = normalizeQuestions(BUILT_IN_DATA);
    initQuestions(qs0);
  } catch (e) {
    console.error(e);
    setStatus('Built-in questions failed to load. Trying MK_100.json...');
    loadQuestionsViaFetch();
  }
})();
