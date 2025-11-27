const getScoreColor = (score) => {
    if (score >= 3.5) return '[&>div]:bg-green-500'
    if (score >= 2.5) return '[&>div]:bg-blue-500'
    if (score >= 1.5) return '[&>div]:bg-yellow-500'
    return '[&>div]:bg-red-500'
}

export{ getScoreColor }
