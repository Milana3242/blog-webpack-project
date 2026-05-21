const interfaceConst = 'interface';

module.exports = (componentName) => `import { classNames } from '@/shared/lib/classnames/classnames';
import cls from './${componentName}.module.scss';

${interfaceConst} I${componentName}Props {
    className?: string;
}

export function ${componentName}({className}: I${componentName}Props) {


    return (
        <div className={classNames(cls.${componentName}, {}, [className])}>

        </div>
    );
};`;
