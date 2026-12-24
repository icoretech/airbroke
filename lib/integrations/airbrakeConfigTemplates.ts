// lib/airbrakeConfigTemplates.ts

//
// Ruby / Rails
//
export const rubyTemplate = `
# config/initializers/airbroke.rb
Airbrake.configure do |config|
  def set_if_responds_to(config, method_name, value)
    config.send("#{method_name}=", value) if config.respond_to?(method_name)
  end

  config.project_id = 1 # any number will do
  config.project_key = '{REPLACE_PROJECT_KEY}'
  config.environment = Rails.env
  config.ignore_environments = %w[development test]

  # Hosts (Airbroke / self-hosted)
  set_if_responds_to(config, :host, '{REPLACE_AIRBROKE_URL}')
  set_if_responds_to(config, :error_host, '{REPLACE_AIRBROKE_URL}')

  # Disable APM + remote config (Airbroke focuses on error reporting)
  set_if_responds_to(config, :performance_stats, false)
  set_if_responds_to(config, :query_stats, false)
  set_if_responds_to(config, :job_stats, false)

  # Some older/newer versions expose these; keep the guards to avoid internet calls:
  set_if_responds_to(config, :queue_stats, false)
  set_if_responds_to(config, :remote_config, false)

  config.root_directory = '/app' if Rails.env.production? || Rails.env.staging?
end

Airbrake.add_filter do |notice|
  # Compared by name, so the app does not need Sidekiq or the pg gem.
  ignored_exceptions = %w[ActiveRecord::ConcurrentMigrationError Sidekiq::Shutdown PG::ConnectionBad]

  if notice.stash[:exception] && notice.stash[:exception].class.ancestors.any? { |klass| ignored_exceptions.include?(klass.name) }
    next notice.ignore! # reading an ignored notice raises
  end

  if request = notice.stash[:rack_request]
    notice[:params][:remote_ip] = request.env['REMOTE_IP']
  end
end
`;

//
// JavaScript (Browser)
//
export const jsclientTemplate = `
import { Notifier } from '@airbrake/browser';

const airbrake = new Notifier({
  projectId: 1, // any number will do
  projectKey: '{REPLACE_PROJECT_KEY}',
  environment: 'production',
  host: '{REPLACE_AIRBROKE_URL}',

  // Disable APM + remote config (Airbroke focuses on error reporting)
  remoteConfig: false,
  performanceStats: false,
  queryStats: false,
  queueStats: false,
});
`;

//
// JavaScript (Node.js)
//
export const nodejsclientTemplate = `
import { Notifier } from '@airbrake/node';

const airbrake = new Notifier({
  projectId: 1, // any number will do
  projectKey: '{REPLACE_PROJECT_KEY}',
  environment: 'production',
  host: '{REPLACE_AIRBROKE_URL}',

  // Disable APM + remote config (Airbroke focuses on error reporting)
  remoteConfig: false,
  performanceStats: false,
  queryStats: false,
  queueStats: false,
});
`;

//
// Python (Generic or Django)
//
export const pythonTemplate = `
import pybrake

notifier = pybrake.Notifier(
    project_id=123,         # any number will do
    project_key='{REPLACE_PROJECT_KEY}',
    host='{REPLACE_AIRBROKE_URL}',
    environment='production',
    remote_config=False,
    performance_stats=False,
    query_stats=False,
    queue_stats=False,
)
`;

//
// iOS / Swift
//
export const iosSwiftTemplate = `
// In your Podfile (iOS):
// use_frameworks!
// pod 'Airbrake-iOS'

import Airbrake_iOS

// NOTE: Airbrake-iOS adds "api." to hostName and sends errors to
// https://api.{REPLACE_AIRBROKE_HOST}, so that name must have a DNS record and
// a TLS certificate and must point to your Airbroke instance.
// Crash reports (the ios-reports endpoint) are not supported by Airbroke.
@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

  func application(_ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {

    ABNotifier.startNotifier(withAPIKey: "{REPLACE_PROJECT_KEY}",
      projectID: "12345",
      hostName: "{REPLACE_AIRBROKE_HOST}",
      environmentName: ABNotifierAutomaticEnvironment,
      useSSL: true,
      delegate: nil
    )

    return true
  }
}
`;

//
// iOS / Objective-C
//
export const iosObjectiveCTemplate = `
#import "ABNotifier.h"

// NOTE: Airbrake-iOS adds "api." to hostName and sends errors to
// https://api.{REPLACE_AIRBROKE_HOST}, so that name must have a DNS record and
// a TLS certificate and must point to your Airbroke instance.
// Crash reports (the ios-reports endpoint) are not supported by Airbroke.
- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
    [ABNotifier startNotifierWithAPIKey:@"{REPLACE_PROJECT_KEY}"
                              projectID:@"12345"
                               hostName:@"{REPLACE_AIRBROKE_HOST}"
                        environmentName:ABNotifierAutomaticEnvironment
                                 useSSL:YES
                               delegate:self];

    return YES;
}
`;

//
// Android
//
export const androidTemplate = `
import com.loopj.android.airbrake.AirbrakeNotifier;

// NOTE: airbrake-android is a legacy notifier and hard-codes api.airbrake.io.
// It cannot be configured to send to your self-hosted Airbroke instance.
public class MainActivity extends Activity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);

    AirbrakeNotifier.register(this, "{REPLACE_PROJECT_KEY}", "production");
  }
}
`;

//
// .NET / C#
export const dotNetTemplate = `
// using Sharpbrake (the official .NET library for Airbrake-compatible servers)

var config = new AirbrakeConfig {
    ProjectId = "12345",
    ProjectKey = "{REPLACE_PROJECT_KEY}",
    Environment = "production",
    Host = "{REPLACE_AIRBROKE_URL}"
};

var notifier = new AirbrakeNotifier(config);
`;

//
// Go (gobrake)
//
export const goTemplate = `
// Install
// go get github.com/airbrake/gobrake/v5

import (
  "github.com/airbrake/gobrake/v5"
  "log"
)

var airbrake = gobrake.NewNotifierWithOptions(&gobrake.NotifierOptions{
  ProjectId:   12345,
  ProjectKey:  "{REPLACE_PROJECT_KEY}",
  Environment: "production",

  Host: "{REPLACE_AIRBROKE_URL}",

  // Disable APM + remote config (Airbroke focuses on error reporting)
  DisableAPM:          true,
  DisableRemoteConfig: true,
})
`;

//
// Java
//
export const javaTemplate = `
// build.gradle
// implementation 'io.airbrake:javabrake:0.3.0'

// using Javabrake
import io.airbrake.javabrake.Notifier;
import io.airbrake.javabrake.Config;

public class Example {
  public static void main(String[] args) {
    Config config = new Config();
    config.projectId = 12345;
    config.projectKey = "{REPLACE_PROJECT_KEY}";
    config.environment = "production";
    config.errorHost = "{REPLACE_AIRBROKE_URL}";

    // Disable APM + remote config (Airbroke focuses on error reporting)
    config.remoteConfig = false;
    config.performanceStats = false;
    config.queryStats = false;
    config.queueStats = false;

    Notifier notifier = new Notifier(config);
  }
}
`;

//
// PHP
//
export const phpTemplate = `
composer require airbrake/phpbrake

<?php

$notifier = new Airbrake\\Notifier([
    'projectId' => 12345,
    'projectKey' => '{REPLACE_PROJECT_KEY}',
    'environment' => 'production',
    'host' => '{REPLACE_AIRBROKE_URL}',
    'remoteConfig' => false,
]);

Airbrake\\Instance::set($notifier);

$handler = new Airbrake\\ErrorHandler($notifier);
$handler->register();
`;
