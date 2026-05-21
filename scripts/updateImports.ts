//этот код используется для автоматического рефакторинга для преобразования импортов(только абсолютных!!) с @ вначале импорта с использованием ts-morph
import { Project } from 'ts-morph';

const project = new Project({});

project.addSourceFilesAtPaths('src/**/*.ts');
project.addSourceFilesAtPaths('src/**/*.tsx');

const files = project.getSourceFiles();

function isAbsolute(value: string) {
    //проверяет абсолютный ли путь(абсолютный путь/импорт должен начинаться на вот эти слои)
    const layers = ['app', 'shared', 'entities', 'features', 'widgets', 'pages'];
    return layers.some((layer) => value.startsWith(layer));
}

files.forEach((sourceFile) => {
    const importDeclarations = sourceFile.getImportDeclarations();
    importDeclarations.forEach((importDeclaration) => {
        const value = importDeclaration.getModuleSpecifierValue();

        if (isAbsolute(value)) {
            //добавляет префикс @
            importDeclaration.setModuleSpecifier(`@/${value}`);
        }
    });
});
 //сохраняет все изменения в файлах
project.save();
