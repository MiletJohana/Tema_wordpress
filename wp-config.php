<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'wordpress' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', '' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         '?RH{YbL3*I;?QI1CLKR!3RRHN *Ql#SfKV>9YW*PkC[CSC/Khz..!?Q?<Su](C+6' );
define( 'SECURE_AUTH_KEY',  'jO!H%`B{cs:z{2>TBG^OMbpt &}0opCF.yiA+w( _R:0|o6hnyaqDg/2b1];K/N6' );
define( 'LOGGED_IN_KEY',    'py~0b`|U;+H?!D,4>?iRq.5c|Lym[<X.$j=pu#[VW-,pXrp|*|Z6IlEdq}[j6Z!u' );
define( 'NONCE_KEY',        '1Qw]Fm<jy-v@S(UPm&wL;MQ(Ao29]4p*[s?AhmNj&i~2L~y_`w_?U(G8[4VfEoJ;' );
define( 'AUTH_SALT',        'nrX5LDS1k:?)b[p1WG0~IVN[ANR5PN7P>1xVtj[e76f3{!Yr.r7E36w)T%ZW$9Xf' );
define( 'SECURE_AUTH_SALT', ':0[e<9qh6Zm5 ,b:)mRX9f+Uh;NA5w#V<Qn}A.ocD2=lf+t[@dB^e2&+mk,Tu:n&' );
define( 'LOGGED_IN_SALT',   'T=nVF8Nm:r-m&e/o[V&f>et}]U(K+4UW&I k.[_xs1$+KI=FbYcqg|1Z}:C(t0Lu' );
define( 'NONCE_SALT',       'Z-?Tu4Tf#40:Hc9-PXd6J;:$.x1vgs?8a1o_i91db1Pf3lV/49X$aY~JBvp6vhij' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
