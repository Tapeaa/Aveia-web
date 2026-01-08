#!/usr/bin/env node

/**
 * Script d'auto-push vers GitHub après un build réussi
 * Usage: node scripts/auto-push.js
 */

const { execSync } = require('child_process');
const path = require('path');

// Couleurs pour les logs
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function execCommand(command, options = {}) {
  try {
    const output = execSync(command, {
      encoding: 'utf-8',
      stdio: 'pipe',
      cwd: path.resolve(__dirname, '..'),
      ...options,
    });
    return { success: true, output };
  } catch (error) {
    return { success: false, error: error.message, output: error.stdout || error.stderr };
  }
}

function getCurrentBranch() {
  const result = execCommand('git rev-parse --abbrev-ref HEAD');
  if (result.success) {
    return result.output.trim();
  }
  return 'main'; // Par défaut
}

function hasChanges() {
  const result = execCommand('git status --porcelain');
  return result.success && result.output.trim().length > 0;
}

function main() {
  log('\n🚀 Démarrage de l\'auto-push vers GitHub...', 'blue');

  // Vérifier si Git est initialisé
  const gitCheck = execCommand('git rev-parse --git-dir');
  if (!gitCheck.success) {
    log('❌ Erreur: Le dépôt Git n\'est pas initialisé.', 'red');
    log('   Exécutez: git init', 'yellow');
    process.exit(1);
  }

  // Vérifier la configuration Git (user.name et user.email)
  const userNameCheck = execCommand('git config user.name');
  const userEmailCheck = execCommand('git config user.email');
  if (!userNameCheck.success || !userEmailCheck.success) {
    log('⚠️  Configuration Git manquante.', 'yellow');
    log('   Configurez votre identité Git:', 'yellow');
    log('   git config user.name "Votre Nom"', 'yellow');
    log('   git config user.email "votre.email@example.com"', 'yellow');
    log('   Ou globalement:', 'yellow');
    log('   git config --global user.name "Votre Nom"', 'yellow');
    log('   git config --global user.email "votre.email@example.com"', 'yellow');
    process.exit(1);
  }

  // Vérifier s'il y a des changements
  if (!hasChanges()) {
    log('ℹ️  Aucun changement détecté. Rien à commiter.', 'yellow');
    process.exit(0);
  }

  // Obtenir la branche actuelle
  const branch = getCurrentBranch();
  log(`📦 Branche actuelle: ${branch}`, 'blue');

  // Ajouter tous les fichiers modifiés
  log('📝 Ajout des fichiers modifiés...', 'blue');
  const addResult = execCommand('git add .');
  if (!addResult.success) {
    log('❌ Erreur lors de l\'ajout des fichiers:', 'red');
    log(addResult.error, 'red');
    process.exit(1);
  }
  log('✅ Fichiers ajoutés avec succès', 'green');

  // Créer un commit avec timestamp
  const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
  const commitMessage = `Build réussi - ${timestamp}`;
  
  log(`💾 Création du commit: "${commitMessage}"...`, 'blue');
  const commitResult = execCommand(`git commit -m "${commitMessage}"`);
  if (!commitResult.success) {
    // Peut-être qu'il n'y a rien à commiter (tous les fichiers sont déjà committés)
    if (commitResult.output.includes('nothing to commit')) {
      log('ℹ️  Rien à commiter. Tous les fichiers sont déjà à jour.', 'yellow');
      process.exit(0);
    }
    log('❌ Erreur lors de la création du commit:', 'red');
    log(commitResult.error, 'red');
    process.exit(1);
  }
  log('✅ Commit créé avec succès', 'green');

  // Vérifier si le remote origin existe
  const remoteCheck = execCommand('git remote get-url origin');
  if (!remoteCheck.success) {
    log('⚠️  Aucun remote "origin" configuré.', 'yellow');
    log('   Pour configurer GitHub:', 'yellow');
    log('   git remote add origin https://github.com/VOTRE_USERNAME/VOTRE_REPO.git', 'yellow');
    log('   Puis relancez ce script.', 'yellow');
    process.exit(0);
  }

  // Push vers GitHub
  log(`🚀 Push vers GitHub (${branch})...`, 'blue');
  const pushResult = execCommand(`git push origin ${branch}`);
  if (!pushResult.success) {
    log('❌ Erreur lors du push vers GitHub:', 'red');
    log(pushResult.error, 'red');
    log('\n💡 Vérifiez:', 'yellow');
    log('   - Que le dépôt GitHub existe', 'yellow');
    log('   - Vos credentials GitHub sont configurés', 'yellow');
    log('   - Que vous avez les droits d\'écriture sur le dépôt', 'yellow');
    process.exit(1);
  }

  log('✅ Push vers GitHub réussi!', 'green');
  log(`\n✨ Votre code est maintenant sur GitHub (branche: ${branch})`, 'green');
}

// Exécuter le script
main();
