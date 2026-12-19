/**
 * Attendance and Shortage Calculation Utilities
 */

/**
 * Calculates attendance metrics for a given subject or overall counts
 * @param {number} attended - Number of classes attended
 * @param {number} total - Total number of classes conducted
 * @param {number} targetPercentage - Desired minimum attendance percentage (e.g. 75)
 */
export function calculateAttendance(attended, total, targetPercentage = 75) {
  const safeAttended = Math.max(0, Number(attended) || 0);
  const safeTotal = Math.max(0, Number(total) || 0);
  const safeTarget = Math.max(1, Math.min(100, Number(targetPercentage) || 75));

  if (safeTotal === 0) {
    return {
      percentage: 100,
      formattedPercentage: '100.0',
      status: 'safe', // 'safe' | 'warning' | 'shortage'
      isShortage: false,
      classesToAttend: 0,
      classesCanBunk: 0,
      message: 'No classes held yet. You are fully on track!'
    };
  }

  const percentage = (safeAttended / safeTotal) * 100;
  const formattedPercentage = percentage.toFixed(1);

  if (percentage < safeTarget) {
    // Shortage condition: Calculate how many consecutive classes to attend to reach target
    // (safeAttended + x) / (safeTotal + x) >= target / 100
    // 100 * safeAttended + 100 * x >= target * safeTotal + target * x
    // x * (100 - target) >= target * safeTotal - 100 * safeAttended
    if (safeTarget >= 100) {
      return {
        percentage,
        formattedPercentage,
        status: 'shortage',
        isShortage: true,
        classesToAttend: Infinity,
        classesCanBunk: 0,
        message: 'A 100% target cannot be restored once a class is missed.'
      };
    }

    const numerator = (safeTarget * safeTotal) - (100 * safeAttended);
    const denominator = 100 - safeTarget;
    const classesToAttend = Math.ceil(numerator / denominator);

    return {
      percentage,
      formattedPercentage,
      status: 'shortage',
      isShortage: true,
      classesToAttend: Math.max(1, classesToAttend),
      classesCanBunk: 0,
      message: `Shortage Alert! You must attend the next ${classesToAttend} ${classesToAttend === 1 ? 'class' : 'classes'} without absence to achieve ${safeTarget}%.`
    };
  }

  // Safe condition: Calculate how many classes can be safely bunked without dropping below target
  // safeAttended / (safeTotal + y) >= target / 100
  // 100 * safeAttended >= target * safeTotal + target * y
  // y * target <= 100 * safeAttended - target * safeTotal
  const numerator = (100 * safeAttended) - (safeTarget * safeTotal);
  const classesCanBunk = Math.floor(numerator / safeTarget);

  // Status classification: safe vs warning
  // Warning if percentage is within 5% of criteria or 0 safe bunks left
  const isNearBorder = percentage < (safeTarget + 4) || classesCanBunk <= 1;
  const status = isNearBorder ? 'warning' : 'safe';

  let message = '';
  if (classesCanBunk === 0) {
    message = `Borderline safe! You cannot miss any upcoming class or you will slip into shortage.`;
  } else if (classesCanBunk === 1) {
    message = `Caution! You can safely miss only 1 class while staying above ${safeTarget}%.`;
  } else {
    message = `You can safely miss ${classesCanBunk} classes and still maintain at least ${safeTarget}%.`;
  }

  return {
    percentage,
    formattedPercentage,
    status,
    isShortage: false,
    classesToAttend: 0,
    classesCanBunk: Math.max(0, classesCanBunk),
    message
  };
}

/**
 * Returns the effective target percentage for a subject, falling back to the global target.
 */
export function getSubjectTarget(subject, defaultTarget = 75) {
  const custom = Number(subject?.target);
  if (Number.isFinite(custom) && custom >= 1 && custom <= 100) {
    return custom;
  }
  const fallback = Number(defaultTarget);
  return Number.isFinite(fallback) && fallback >= 1 && fallback <= 100 ? fallback : 75;
}

/**
 * Simulates attendance based on what-if scenario
 */
export function simulateAttendance(attended, total, willAttend, willMiss, targetPercentage = 75) {
  const newAttended = attended + willAttend;
  const newTotal = total + willAttend + willMiss;
  return calculateAttendance(newAttended, newTotal, targetPercentage);
}

/**
 * Computes end-of-semester feasibility given a number of remaining scheduled lectures
 */
export function calculateSemesterPlanner(attended, total, remainingClasses, targetPercentage = 75) {
  const safeAttended = Math.max(0, Number(attended) || 0);
  const safeTotal = Math.max(0, Number(total) || 0);
  const safeRemaining = Math.max(0, Math.floor(Number(remainingClasses) || 0));
  const safeTarget = Math.max(1, Math.min(100, Number(targetPercentage) || 75));

  const maxTotal = safeTotal + safeRemaining;
  const maxAttended = safeAttended + safeRemaining;
  const maxPercentage = maxTotal > 0 ? (maxAttended / maxTotal) * 100 : 100;
  const isReachable = maxPercentage >= safeTarget;

  // Minimum total attended needed by end of semester: ceil((safeTarget / 100) * maxTotal)
  const requiredTotalAttended = Math.ceil((safeTarget * maxTotal) / 100 - 1e-9);
  const requiredFromRemaining = Math.max(0, requiredTotalAttended - safeAttended);
  const canSkipFromRemaining = isReachable ? Math.max(0, safeRemaining - requiredFromRemaining) : 0;

  return {
    maxTotal,
    maxAttended,
    maxPercentage,
    formattedMaxPercentage: maxPercentage.toFixed(1),
    isReachable,
    requiredFromRemaining,
    canSkipFromRemaining
  };
}
