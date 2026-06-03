<?php
/*
Plugin Name: CD Calculator by Calculator.iO
Plugin URI: https://www.calculator.io/cd-calculator/
Description: Use our free CD Calculator to estimate your certificate of deposit returns. Easily calculate compound interest, APY, and total earnings at maturity.
Version: 1.0.0
Author: www.calculator.io / CD Calculator
Author URI: https://www.calculator.io/
License: GPLv2 or later
Text Domain: calcio_cd_calculator
*/

if (!defined('ABSPATH')) exit;

if (!function_exists('add_shortcode')) return "No direct call for CD Calculator by www.calculator.io";

function calcio_cd_calculator_shortcode(){
    $page = 'index.html';
    return '<h2><img src="' . esc_url(plugins_url('assets/images/icon-48.png', __FILE__ )) . '" width="48" height="48">CD Calculator</h2><div><iframe style="background:transparent; overflow: scroll" src="' . esc_url(plugins_url($page, __FILE__ )) . '" width="100%" frameBorder="0" allowtransparency="true" onload="this.style.height = this.contentWindow.document.documentElement.scrollHeight + \'px\';" id="calcio_cd_calculator_iframe"></iframe></div>';
}


add_shortcode( 'calcio_cd_calculator', 'calcio_cd_calculator_shortcode' );