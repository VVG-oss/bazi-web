// 道教八字测评题库
const questionBank = {
    // 基础验证题组
    basic: [
        {
            id: 'B001',
            title: '当清晨第一缕阳光照进房间，您的第一反应是？',
            category: 'basic',
            options: [
                { text: '感恩天地恩赐，心怀感激', traits: ['慈悲', '感恩'] },
                { text: '精神振奋，准备迎接新的挑战', traits: ['积极', '进取'] },
                { text: '按既定计划，有序开始一天', traits: ['规律', '稳重'] },
                { text: '灵感迸发，想要创造美好', traits: ['创造', '灵感'] }
            ]
        },
        {
            id: 'B002',
            title: '面对他人的求助，您内心的第一念头是？',
            category: 'basic',
            options: [
                { text: '尽己所能，慷慨相助', traits: ['慈悲', '助人'] },
                { text: '先了解情况，理性判断', traits: ['理性', '谨慎'] },
                { text: '量力而行，不勉强自己', traits: ['务实', '自保'] },
                { text: '看缘分和心情而定', traits: ['随缘', '自在'] }
            ]
        },
        {
            id: 'B003',
            title: '在安静的夜晚，您最喜欢做什么？',
            category: 'basic',
            options: [
                { text: '读书学习，充实自己', traits: ['好学', '上进'] },
                { text: '冥想静坐，内观自省', traits: ['内省', '修行'] },
                { text: '规划未来，制定计划', traits: ['规划', '远见'] },
                { text: '享受当下，随心而动', traits: ['自在', '享受'] }
            ]
        },
        {
            id: 'B004',
            title: '遇到挫折时，您通常的反应是？',
            category: 'basic',
            options: [
                { text: '越挫越勇，迎难而上', traits: ['坚韧', '勇敢'] },
                { text: '冷静分析，寻找原因', traits: ['理性', '分析'] },
                { text: '接受现实，顺其自然', traits: ['随缘', '平和'] },
                { text: '转换思路，另辟蹊径', traits: ['灵活', '变通'] }
            ]
        },
        {
            id: 'B005',
            title: '您认为人生最重要的是？',
            category: 'basic',
            options: [
                { text: '道德品行，正直做人', traits: ['正直', '品德'] },
                { text: '事业成就，实现价值', traits: ['进取', '成就'] },
                { text: '家庭和睦，平安幸福', traits: ['和谐', '稳定'] },
                { text: '自在逍遥，随心而活', traits: ['自由', '洒脱'] }
            ]
        }
    ],

    // 正官格相关题目
    zhengGuan: [
        {
            id: 'ZG001',
            title: '在团队中，您更倾向于扮演什么角色？',
            category: 'pattern',
            pattern: '正官格',
            options: [
                { text: '领导者，制定规则和方向', traits: ['领导', '权威'] },
                { text: '协调者，维护团队和谐', traits: ['协调', '和谐'] },
                { text: '执行者，认真完成任务', traits: ['执行', '责任'] },
                { text: '智囊团，提供建议和方案', traits: ['智慧', '谋略'] }
            ]
        },
        {
            id: 'ZG002',
            title: '对于规则和制度，您的态度是？',
            category: 'pattern',
            pattern: '正官格',
            options: [
                { text: '严格遵守，以身作则', traits: ['守规', '正直'] },
                { text: '基本遵守，适度变通', traits: ['平衡', '灵活'] },
                { text: '视情况而定，不拘泥', traits: ['变通', '实用'] },
                { text: '追求自由，不喜约束', traits: ['自由', '独立'] }
            ]
        },
        {
            id: 'ZG003',
            title: '处理冲突时，您会？',
            category: 'pattern',
            pattern: '正官格',
            options: [
                { text: '公正裁决，依理处理', traits: ['公正', '理性'] },
                { text: '调和双方，寻求共识', traits: ['调和', '圆融'] },
                { text: '坚持原则，据理力争', traits: ['原则', '坚定'] },
                { text: '避免冲突，保持距离', traits: ['避让', '和平'] }
            ]
        }
    ],

    // 七杀格相关题目
    qiSha: [
        {
            id: 'QS001',
            title: '面对竞争，您的心态是？',
            category: 'pattern',
            pattern: '七杀格',
            options: [
                { text: '勇往直前，志在必得', traits: ['竞争', '进取'] },
                { text: '稳扎稳打，步步为营', traits: ['稳健', '策略'] },
                { text: '顺其自然，尽力而为', traits: ['平和', '随缘'] },
                { text: '另辟蹊径，避免正面竞争', traits: ['智慧', '变通'] }
            ]
        },
        {
            id: 'QS002',
            title: '遇到强大的对手时，您会？',
            category: 'pattern',
            pattern: '七杀格',
            options: [
                { text: '激发斗志，全力以赴', traits: ['斗志', '勇敢'] },
                { text: '学习对方，提升自己', traits: ['学习', '进步'] },
                { text: '寻找弱点，智取胜利', traits: ['智谋', '策略'] },
                { text: '避其锋芒，等待时机', traits: ['忍耐', '智慧'] }
            ]
        },
        {
            id: 'QS003',
            title: '您如何看待挑战？',
            category: 'pattern',
            pattern: '七杀格',
            options: [
                { text: '越难越兴奋，享受征服感', traits: ['挑战', '征服'] },
                { text: '理性分析，稳步应对', traits: ['理性', '稳健'] },
                { text: '量力而行，不强求', traits: ['务实', '自知'] },
                { text: '寻求帮助，团队合作', traits: ['合作', '智慧'] }
            ]
        }
    ],

    // 正财格相关题目
    zhengCai: [
        {
            id: 'ZC001',
            title: '对于金钱和财富，您的观念是？',
            category: 'pattern',
            pattern: '正财格',
            options: [
                { text: '勤劳致富，一分耕耘一分收获', traits: ['勤劳', '踏实'] },
                { text: '合理规划，稳健增值', traits: ['理财', '规划'] },
                { text: '够用就好，不必强求', traits: ['知足', '平和'] },
                { text: '追求财富，改善生活', traits: ['进取', '改善'] }
            ]
        },
        {
            id: 'ZC002',
            title: '您的消费习惯是？',
            category: 'pattern',
            pattern: '正财格',
            options: [
                { text: '精打细算，从不浪费', traits: ['节俭', '理性'] },
                { text: '合理消费，注重品质', traits: ['品质', '平衡'] },
                { text: '随心而买，享受生活', traits: ['享受', '自在'] },
                { text: '投资自己，长远考虑', traits: ['投资', '远见'] }
            ]
        }
    ],

    // 偏财格相关题目
    pianCai: [
        {
            id: 'PC001',
            title: '对于投资机会，您会？',
            category: 'pattern',
            pattern: '偏财格',
            options: [
                { text: '敏锐把握，果断出手', traits: ['敏锐', '果断'] },
                { text: '谨慎评估，理性投资', traits: ['谨慎', '理性'] },
                { text: '小试牛刀，控制风险', traits: ['试探', '控制'] },
                { text: '不感兴趣，专注本业', traits: ['专注', '稳定'] }
            ]
        },
        {
            id: 'PC002',
            title: '意外之财来临时，您会？',
            category: 'pattern',
            pattern: '偏财格',
            options: [
                { text: '再投资，钱生钱', traits: ['投资', '增值'] },
                { text: '存起来，以备不时之需', traits: ['储蓄', '谨慎'] },
                { text: '享受生活，犒劳自己', traits: ['享受', '奖赏'] },
                { text: '分享他人，积德行善', traits: ['慈善', '分享'] }
            ]
        }
    ],

    // 正印格相关题目
    zhengYin: [
        {
            id: 'ZY001',
            title: '您最喜欢的学习方式是？',
            category: 'pattern',
            pattern: '正印格',
            options: [
                { text: '系统学习，深入研究', traits: ['系统', '深入'] },
                { text: '向他人请教，虚心学习', traits: ['谦虚', '请教'] },
                { text: '实践中学习，边做边学', traits: ['实践', '体验'] },
                { text: '随兴而学，保持好奇', traits: ['好奇', '自由'] }
            ]
        },
        {
            id: 'ZY002',
            title: '对待传统文化，您的态度是？',
            category: 'pattern',
            pattern: '正印格',
            options: [
                { text: '深入学习，传承发扬', traits: ['传承', '发扬'] },
                { text: '尊重理解，适度学习', traits: ['尊重', '理解'] },
                { text: '取其精华，与时俱进', traits: ['选择', '创新'] },
                { text: '兴趣一般，随缘了解', traits: ['随缘', '开放'] }
            ]
        }
    ],

    // 食神格相关题目
    shiShen: [
        {
            id: 'SS001',
            title: '您如何看待生活？',
            category: 'pattern',
            pattern: '食神格',
            options: [
                { text: '享受当下，知足常乐', traits: ['享受', '知足'] },
                { text: '追求品质，精致生活', traits: ['品质', '精致'] },
                { text: '简单就好，不必复杂', traits: ['简单', '朴素'] },
                { text: '充满激情，活出精彩', traits: ['激情', '精彩'] }
            ]
        },
        {
            id: 'SS002',
            title: '闲暇时光，您喜欢？',
            category: 'pattern',
            pattern: '食神格',
            options: [
                { text: '品茶赏景，修身养性', traits: ['品味', '修养'] },
                { text: '创作表达，展现才华', traits: ['创作', '才华'] },
                { text: '社交聚会，分享快乐', traits: ['社交', '分享'] },
                { text: '独处思考，内心宁静', traits: ['独处', '宁静'] }
            ]
        }
    ],

    // 伤官格相关题目
    shangGuan: [
        {
            id: 'SG001',
            title: '对于创新和改变，您的态度是？',
            category: 'pattern',
            pattern: '伤官格',
            options: [
                { text: '勇于创新，打破常规', traits: ['创新', '突破'] },
                { text: '理性创新，稳步改进', traits: ['理性', '改进'] },
                { text: '保守稳定，谨慎改变', traits: ['保守', '稳定'] },
                { text: '顺应变化，灵活应对', traits: ['适应', '灵活'] }
            ]
        },
        {
            id: 'SG002',
            title: '表达自己的想法时，您会？',
            category: 'pattern',
            pattern: '伤官格',
            options: [
                { text: '直言不讳，真实表达', traits: ['直接', '真实'] },
                { text: '委婉含蓄，照顾他人', traits: ['委婉', '体贴'] },
                { text: '选择时机，恰当表达', traits: ['智慧', '时机'] },
                { text: '保持沉默，内心明了', traits: ['内敛', '沉默'] }
            ]
        }
    ]
};

// 获取基础题目
function getBasicQuestions() {
    return questionBank.basic;
}

// 根据格局获取相关题目
function getPatternQuestions(pattern) {
    const questions = [];
    
    switch(pattern) {
        case '正官格':
            questions.push(...questionBank.zhengGuan);
            break;
        case '七杀格':
            questions.push(...questionBank.qiSha);
            break;
        case '正财格':
            questions.push(...questionBank.zhengCai);
            break;
        case '偏财格':
            questions.push(...questionBank.pianCai);
            break;
        case '正印格':
            questions.push(...questionBank.zhengYin);
            break;
        case '食神格':
            questions.push(...questionBank.shiShen);
            break;
        case '伤官格':
            questions.push(...questionBank.shangGuan);
            break;
        default:
            // 混合选择
            questions.push(...questionBank.zhengGuan.slice(0, 2));
            questions.push(...questionBank.zhengCai.slice(0, 2));
            questions.push(...questionBank.zhengYin.slice(0, 2));
    }
    
    return questions;
}

// 根据十神获取相关题目
function getTenGodQuestions(tenGods) {
    const questions = [];
    
    // 根据十神配置选择相应的题目
    // 这里简化处理，实际可以更复杂
    Object.keys(tenGods).forEach(key => {
        const god = tenGods[key];
        if (Array.isArray(god)) {
            god.forEach(g => {
                if (g === '正官' && questionBank.zhengGuan.length > 0) {
                    questions.push(questionBank.zhengGuan[0]);
                } else if (g === '七杀' && questionBank.qiSha.length > 0) {
                    questions.push(questionBank.qiSha[0]);
                }
                // ... 其他十神类似处理
            });
        }
    });
    
    // 如果题目不够，补充一些基础题
    if (questions.length < 7) {
        questions.push(...questionBank.basic.slice(2, 7));
    }
    
    return questions.slice(0, 7);
}