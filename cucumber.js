export default{
    paths:['src/features/**/*.feature'],
    import:[
        'src/stepdefinitions/**/*.js',
        'src/support/**/*.js'
    ],
    format:['progress','allure-cucumberjs/reporter'],
    formatOptions:{
        resultsDir:'allure-results'
    }
};