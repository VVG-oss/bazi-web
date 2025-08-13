// 八字计算核心类 - 基于传统命理学理论
class BaziCalculator {
    constructor() {
        // 十天干
        this.tianGan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
        
        // 十二地支
        this.diZhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
        
        // 五行对应关系
        this.wuXing = {
            '甲': '木', '乙': '木',
            '丙': '火', '丁': '火', 
            '戊': '土', '己': '土',
            '庚': '金', '辛': '金',
            '壬': '水', '癸': '水',
            '子': '水', '丑': '土', '寅': '木', '卯': '木',
            '辰': '土', '巳': '火', '午': '火', '未': '土',
            '申': '金', '酉': '金', '戌': '土', '亥': '水'
        };
        
        // 阴阳属性
        this.yinYang = {
            '甲': '阳', '乙': '阴', '丙': '阳', '丁': '阴', '戊': '阳',
            '己': '阴', '庚': '阳', '辛': '阴', '壬': '阳', '癸': '阴',
            '子': '阳', '丑': '阴', '寅': '阳', '卯': '阴', '辰': '阳',
            '巳': '阴', '午': '阳', '未': '阴', '申': '阳', '酉': '阴',
            '戌': '阳', '亥': '阴'
        };
        
        // 地支藏干
        this.cangGan = {
            '子': ['癸'], '丑': ['己', '癸', '辛'], '寅': ['甲', '丙', '戊'], '卯': ['乙'],
            '辰': ['戊', '乙', '癸'], '巳': ['丙', '戊', '庚'], '午': ['丁', '己'], '未': ['己', '丁', '乙'],
            '申': ['庚', '壬', '戊'], '酉': ['辛'], '戌': ['戊', '辛', '丁'], '亥': ['壬', '甲']
        };
    }

    // 主计算入口
    calculate(year, month, day, hour, gender) {
        try {
            console.log(`开始计算八字: ${year}-${month}-${day} ${hour}时 性别:${gender}`);
            
            // 1. 计算四柱干支
            const fourPillars = this.calculateFourPillars(year, month, day, hour);
            console.log('四柱计算完成:', fourPillars);
            
            // 2. 分析五行分布
            const fiveElements = this.analyzeFiveElements(fourPillars);
            console.log('五行分析完成:', fiveElements);
            
            // 3. 计算十神关系
            const tenGods = this.calculateTenGods(fourPillars);
            console.log('十神计算完成:', tenGods);
            
            // 4. 判定格局
            const pattern = this.determinePattern(fourPillars, tenGods, fiveElements);
            console.log('格局判定完成:', pattern);
            
            // 5. 分析用神喜忌
            const useGod = this.analyzeUseGod(fourPillars, fiveElements, month);
            console.log('用神分析完成:', useGod);
            
            // 6. 确定候选人格类型
            const candidateTypes = this.getCandidateTypes(pattern, tenGods, fiveElements);
            console.log('候选类型确定:', candidateTypes);
            
            return {
                fourPillars: fourPillars,
                fiveElements: fiveElements,
                tenGods: tenGods,
                pattern: pattern,
                useGod: useGod,
                candidateTypes: candidateTypes,
                gender: gender,
                calculatedAt: new Date().toISOString()
            };
            
        } catch (error) {
            console.error('八字计算错误:', error);
            return null;
        }
    }

    // 计算四柱干支
    calculateFourPillars(year, month, day, hour) {
        // 年柱
        const yearPillar = this.getYearPillar(year);
        
        // 月柱（需要考虑节气）
        const monthPillar = this.getMonthPillar(year, month);
        
        // 日柱
        const dayPillar = this.getDayPillar(year, month, day);
        
        // 时柱
        const hourPillar = this.getHourPillar(dayPillar.gan, hour);
        
        return {
            year: yearPillar,
            month: monthPillar, 
            day: dayPillar,
            hour: hourPillar
        };
    }

    // 获取年柱
    getYearPillar(year) {
        // 以1984年甲子开始计算
        const base = 1984;
        const offset = year - base;
        
        const ganIndex = offset % 10;
        const zhiIndex = offset % 12;
        
        return {
            gan: this.tianGan[ganIndex < 0 ? ganIndex + 10 : ganIndex],
            zhi: this.diZhi[zhiIndex < 0 ? zhiIndex + 12 : zhiIndex]
        };
    }

    // 获取月柱
    getMonthPillar(year, month) {
        // 简化的月柱计算，实际应考虑节气
        const yearGan = this.getYearPillar(year).gan;
        const yearGanIndex = this.tianGan.indexOf(yearGan);
        
        // 月支从寅开始（正月建寅）
        const monthZhiIndex = (month + 1) % 12;
        const monthZhi = this.diZhi[monthZhiIndex];
        
        // 月干计算口诀：甲己之年丙作首
        let monthGanIndex;
        switch (yearGanIndex % 5) {
            case 0: case 5: // 甲己年
                monthGanIndex = (month + 1) % 10;
                break;
            case 1: case 6: // 乙庚年  
                monthGanIndex = (month + 3) % 10;
                break;
            case 2: case 7: // 丙辛年
                monthGanIndex = (month + 5) % 10;
                break;
            case 3: case 8: // 丁壬年
                monthGanIndex = (month + 7) % 10;
                break;
            case 4: case 9: // 戊癸年
                monthGanIndex = (month + 9) % 10;
                break;
        }
        
        return {
            gan: this.tianGan[monthGanIndex],
            zhi: monthZhi
        };
    }

    // 获取日柱（简化算法）
    getDayPillar(year, month, day) {
        // 使用简化的万年历算法
        const baseDate = new Date(1900, 0, 1);
        const targetDate = new Date(year, month - 1, day);
        const daysDiff = Math.floor((targetDate - baseDate) / (1000 * 60 * 60 * 24));
        
        // 1900年1月1日为甲辰日（假设）
        const ganIndex = (daysDiff + 0) % 10;
        const zhiIndex = (daysDiff + 4) % 12;
        
        return {
            gan: this.tianGan[ganIndex < 0 ? ganIndex + 10 : ganIndex],
            zhi: this.diZhi[zhiIndex < 0 ? zhiIndex + 12 : zhiIndex]
        };
    }

    // 获取时柱
    getHourPillar(dayGan, hour) {
        // 时支计算（每两小时一个时辰）
        const hourZhiIndex = Math.floor((hour + 1) / 2) % 12;
        const hourZhi = this.diZhi[hourZhiIndex];
        
        // 时干计算，依据日干推时干
        const dayGanIndex = this.tianGan.indexOf(dayGan);
        let hourGanIndex;
        
        switch (dayGanIndex % 5) {
            case 0: case 5: // 甲己日
                hourGanIndex = hourZhiIndex % 10;
                break;
            case 1: case 6: // 乙庚日
                hourGanIndex = (hourZhiIndex + 2) % 10;
                break;
            case 2: case 7: // 丙辛日
                hourGanIndex = (hourZhiIndex + 4) % 10;
                break;
            case 3: case 8: // 丁壬日
                hourGanIndex = (hourZhiIndex + 6) % 10;
                break;
            case 4: case 9: // 戊癸日
                hourGanIndex = (hourZhiIndex + 8) % 10;
                break;
        }
        
        return {
            gan: this.tianGan[hourGanIndex],
            zhi: hourZhi
        };
    }

    // 分析五行分布
    analyzeFiveElements(fourPillars) {
        const elements = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
        const details = [];
        
        // 统计天干地支的五行
        Object.keys(fourPillars).forEach(pillarName => {
            const pillar = fourPillars[pillarName];
            
            // 天干五行
            const ganElement = this.wuXing[pillar.gan];
            elements[ganElement]++;
            details.push(`${pillarName}干${pillar.gan}(${ganElement})`);
            
            // 地支五行
            const zhiElement = this.wuXing[pillar.zhi];
            elements[zhiElement]++;
            details.push(`${pillarName}支${pillar.zhi}(${zhiElement})`);
        });
        
        // 找出最旺和最弱的五行
        const elementEntries = Object.entries(elements);
        const strongest = elementEntries.reduce((a, b) => a[1] > b[1] ? a : b)[0];
        const weakest = elementEntries.reduce((a, b) => a[1] < b[1] ? a : b)[0];
        
        return {
            distribution: elements,
            strongest: strongest,
            weakest: weakest,
            total: Object.values(elements).reduce((a, b) => a + b, 0),
            details: details
        };
    }

    // 计算十神关系
    calculateTenGods(fourPillars) {
        const dayGan = fourPillars.day.gan;
        const dayGanIndex = this.tianGan.indexOf(dayGan);
        const tenGods = {};
        
        Object.keys(fourPillars).forEach(pillarName => {
            if (pillarName === 'day') return; // 跳过日干自己
            
            const pillar = fourPillars[pillarName];
            
            // 分析天干十神关系
            const ganRelation = this.getTenGodRelation(dayGan, pillar.gan);
            tenGods[`${pillarName}干`] = ganRelation;
            
            // 分析地支藏干十神关系
            const cangGans = this.cangGan[pillar.zhi];
            const zhiRelations = cangGans.map(cg => this.getTenGodRelation(dayGan, cg));
            tenGods[`${pillarName}支`] = zhiRelations;
        });
        
        return tenGods;
    }

    // 获取两个天干的十神关系
    getTenGodRelation(dayGan, otherGan) {
        if (dayGan === otherGan) return '比肩';
        
        const dayIndex = this.tianGan.indexOf(dayGan);
        const otherIndex = this.tianGan.indexOf(otherGan);
        
        const dayElement = this.wuXing[dayGan];
        const otherElement = this.wuXing[otherGan];
        const dayYinYang = this.yinYang[dayGan];
        const otherYinYang = this.yinYang[otherGan];
        
        // 同五行
        if (dayElement === otherElement) {
            return dayYinYang === otherYinYang ? '比肩' : '劫财';
        }
        
        // 我生者为食伤
        if (this.isGenerate(dayElement, otherElement)) {
            return dayYinYang === otherYinYang ? '食神' : '伤官';
        }
        
        // 我克者为财
        if (this.isRestraint(dayElement, otherElement)) {
            return dayYinYang === otherYinYang ? '偏财' : '正财';
        }
        
        // 克我者为官杀
        if (this.isRestraint(otherElement, dayElement)) {
            return dayYinYang === otherYinYang ? '七杀' : '正官';
        }
        
        // 生我者为印
        if (this.isGenerate(otherElement, dayElement)) {
            return dayYinYang === otherYinYang ? '偏印' : '正印';
        }
        
        return '未知';
    }

    // 判断五行相生关系
    isGenerate(element1, element2) {
        const generates = {
            '木': '火',
            '火': '土', 
            '土': '金',
            '金': '水',
            '水': '木'
        };
        return generates[element1] === element2;
    }

    // 判断五行相克关系
    isRestraint(element1, element2) {
        const restraints = {
            '木': '土',
            '土': '水',
            '水': '火', 
            '火': '金',
            '金': '木'
        };
        return restraints[element1] === element2;
    }

    // 判定格局
    determinePattern(fourPillars, tenGods, fiveElements) {
        const monthGan = fourPillars.month.gan;
        const monthZhi = fourPillars.month.zhi;
        
        // 查看月令藏干
        const monthCangGan = this.cangGan[monthZhi];
        const monthMainGan = monthCangGan[0]; // 本气
        
        // 判断月令十神
        const monthTenGod = this.getTenGodRelation(fourPillars.day.gan, monthMainGan);
        
        // 基于月令十神确定格局
        let pattern = '';
        switch (monthTenGod) {
            case '正官':
                pattern = '正官格';
                break;
            case '七杀':
                pattern = '七杀格';
                break;
            case '正财':
                pattern = '正财格';
                break;
            case '偏财':
                pattern = '偏财格';
                break;
            case '正印':
                pattern = '正印格';
                break;
            case '偏印':
                pattern = '偏印格';
                break;
            case '食神':
                pattern = '食神格';
                break;
            case '伤官':
                pattern = '伤官格';
                break;
            default:
                pattern = '普通格局';
        }
        
        // 判断格局强弱
        const strength = this.analyzePatternStrength(fourPillars, monthTenGod);
        
        return {
            main: pattern,
            monthTenGod: monthTenGod,
            strength: strength,
            description: this.getPatternDescription(pattern)
        };
    }

    // 分析格局强弱
    analyzePatternStrength(fourPillars, monthTenGod) {
        // 简化的强弱判断
        let strength = 50; // 基础分数
        
        // 检查是否有相同十神在其他柱
        Object.keys(fourPillars).forEach(pillarName => {
            if (pillarName === 'month') return;
            
            const pillar = fourPillars[pillarName];
            const relation = this.getTenGodRelation(fourPillars.day.gan, pillar.gan);
            
            if (relation === monthTenGod) {
                strength += 20; // 有相同十神加强
            }
        });
        
        if (strength >= 80) return '强';
        if (strength >= 60) return '中';
        return '弱';
    }

    // 获取格局描述
    getPatternDescription(pattern) {
        const descriptions = {
            '正官格': '正直守法，有责任心，适合管理工作',
            '七杀格': '果断勇敢，有魄力，能在困境中脱颖而出', 
            '正财格': '勤劳务实，善于理财，重视家庭',
            '偏财格': '机敏灵活，善于把握机会，适应力强',
            '正印格': '慈祥温和，好学上进，有文化修养',
            '偏印格': '思维独特，富有创意，不走寻常路',
            '食神格': '乐观开朗，有福气，享受生活',
            '伤官格': '才华横溢，有表现欲，善于创新'
        };
        
        return descriptions[pattern] || '性格平和，适应力较强';
    }

    // 分析用神喜忌
    analyzeUseGod(fourPillars, fiveElements, month) {
        const dayGan = fourPillars.day.gan;
        const dayElement = this.wuXing[dayGan];
        
        // 简化的用神分析
        let useGod = '';
        let avoidGod = '';
        
        // 根据五行分布判断
        const strongest = fiveElements.strongest;
        const weakest = fiveElements.weakest;
        
        if (fiveElements.distribution[dayElement] <= 2) {
            // 日主偏弱，喜印比
            useGod = this.getElementThatGenerates(dayElement);
            avoidGod = this.getElementThatRestraints(dayElement);
        } else {
            // 日主偏强，喜财官食伤
            useGod = this.getElementThatRestraints(dayElement);
            avoidGod = this.getElementThatGenerates(dayElement);
        }
        
        return {
            useGod: useGod,
            avoidGod: avoidGod,
            dayElement: dayElement,
            analysis: `日主${dayElement}，${fiveElements.distribution[dayElement] <= 2 ? '偏弱' : '偏强'}`
        };
    }

    // 获取生某五行的五行
    getElementThatGenerates(element) {
        const generateMap = {
            '木': '水',
            '火': '木',
            '土': '火',
            '金': '土', 
            '水': '金'
        };
        return generateMap[element];
    }

    // 获取克某五行的五行
    getElementThatRestraints(element) {
        const restraintMap = {
            '木': '金',
            '火': '水',
            '土': '木',
            '金': '火',
            '水': '土'
        };
        return restraintMap[element];
    }

    // 确定候选人格类型
    getCandidateTypes(pattern, tenGods, fiveElements) {
        const candidates = [];
        
        // 基于格局确定基础类型范围
        const patternTypeMap = {
            '正官格': [1, 2, 3, 4, 5],
            '七杀格': [6, 7, 8, 9, 10], 
            '正财格': [11, 12, 13, 14, 15],
            '偏财格': [16, 17, 18, 19, 20],
            '正印格': [21, 22, 23, 24, 25],
            '偏印格': [26, 27, 28, 29, 30],
            '食神格': [31, 32, 33, 34, 35],
            '伤官格': [36, 37, 38, 39, 40]
        };
        
        const baseTypes = patternTypeMap[pattern.main] || [1, 2, 3, 4, 5];
        
        // 根据五行最旺元素微调
        const elementAdjust = {
            '木': 0,
            '火': 1, 
            '土': 2,
            '金': 3,
            '水': 4
        };
        
        const adjust = elementAdjust[fiveElements.strongest] || 0;
        
        // 选择3-5个候选类型
        for (let i = 0; i < 3; i++) {
            const typeIndex = (adjust + i) % baseTypes.length;
            candidates.push(baseTypes[typeIndex]);
        }
        
        return candidates;
    }
}

// 创建全局实例
window.baziCalculator = new BaziCalculator();

// 测试函数
function testBaziCalculation() {
    console.log('开始测试八字计算...');
    const result = window.baziCalculator.calculate(1990, 5, 15, 10, 'male');
    console.log('测试结果:', result);
    return result;
}