import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';

/**
 * Initialization data for the m269-25j-student extension.
 */
const plugin: JupyterFrontEndPlugin<void> = {
  id: 'm269-25j-student:plugin',
  description: 'An extension for OU Students studying M269 in 25J',
  autoStart: true,
  activate: (app: JupyterFrontEnd) => {
    console.log('JupyterLab extension m269-25j-student is activated!');
  }
};

export default plugin;
