const books=[
 {
  "file": "1.+logic+and+sets.pdf",
  "sha256": "71d87fa0ac7db0325b544e55472ae8a513b7bb33dea2796b6bfbb7b0df313059",
  "pages": [
   {
    "n": 1,
    "head": [
     "Exercise 1.1",
     "1.1 命题的定义",
     "Définition 1.2: 命题（Proposition）、真值",
     "Exemple 1.3"
    ],
    "text": "1 逻辑 1\n1 逻辑\n目标:\n• （逻辑）命题的定义\n• 逻辑联结词（命题的运算）：¬（否定） ∨（析取） ∧（合取） ⇒（蕴含） ⇔（等价）\n• 命题公式（或命题形式）的定义\n• 指派、真值表，用真值表解决证明逻辑等价（De Morgen律、重要等价等）、解决逻辑\n问题\nExercise 1.1\n你正在一个迷宫中行走，突然发现自己面前有三条可能的道路：左边的道路铺\n着黄金，前方的道路铺着大理石，而右边的道路则由小石子铺成。每条道路都\n有一名守护者保护。你与守护者们交谈，他们告诉你如下信息：\n– 黄金道路的守护者：“这条路会直接带你到达中心。此外，如果石子路能带\n你到达中心，那么大理石路也能带你到达中心。”\n– 大理石道路的守护者：“黄金路和石子路都不会带你到达中心。”\n– 石子道路的守护者：“走黄金路你就能到达中心， 走大理石路你就会迷\n路。”\n如果你知道所有守护者都在说谎，你能选择一条确信会带你到达迷宫中心的道\n路吗？如果可以，你会选择哪条路？为什么？\n1.1 命题的定义\nDéfinition 1.2: 命题（Proposition）、真值\n一个（逻辑）命题 是可判断真假的陈述句。\n如果一个命题 P 是真的（resp. 假的），我们称 P 的 真值 为 1 （resp. 0）。\nExemple 1.3\n(1) 1 + 1 = 2\n(2) 对任意的 n ∈ N， n2 + n + 41 是一个素数。"
   },
   {
    "n": 2,
    "head": [
     "Définition 1.4",
     "Mathshell 1.5"
    ],
    "text": "1 逻辑 2\n(3) （欧拉猜想）丢番图方程 a4 + b4 + c4 = d4 没有整数解。\n（N. Elkies，1986）26824404 + 153656394 + 187967604 = 206156734\n（R. Frye，1988）958004 + 2175194 + 4145604 = 4224814\n(4) （1 + 1）每个不小于6的偶数是两个奇素数的和。\n(5) 1 + 1是否等于2？\n(6) 上课不许迟到！\nDéfinition 1.4\n我们给出下列不同名字的数学结果的定义。\n• 公理 (axiom, axiome) 是假定正确的（逻辑）命题。\n• 命题 (proposition, proposition) 是被证明是正确的（逻辑）命题。（逻辑意义上\n的正确的命题）\n• 定理 (theorem, théorème) 是重要的命题。\n• 引理 (lemma, lemme) 是不很重要的命题，通常需要技巧性，但是在证明其他定\n理中需要用到。\n• 推论 (corollary, corollaire) 是能够立即从其他命题得到的命题。\n• 数学对象的性质 (properties, propriétés) 是关于这个数学对象的命题。\n• 猜想 (conjecture, conjecture) 是还未被证明，但数学家认为是对的（逻辑）命\n题。\nMathshell 1.5\n• 欧式几何：三角形内角和 = 180◦ （平面）\n• 黎曼几何：三角形内角和 > 180◦ （球面）\n• 罗巴切夫斯基几何：三角形内角和 < 180◦ （马鞍面）\n直线？角度？"
   },
   {
    "n": 3,
    "head": [
     "1.2 逻辑联结词",
     "Définition 1.6: 合取（Conjunction）",
     "Définition 1.7: 析取（disjunction）",
     "Définition 1.8: 非（negation）",
     "Définition 1.9"
    ],
    "text": "1 逻辑 3\n1.2 逻辑联结词\nDéfinition 1.6: 合取（Conjunction）\n令 P, Q 为命题。我们用下列表格（真值表）定义命题“P 且 Q” （或“P 、Q 合取\n式”），记为 P ∧ Q：\nP Q P ∧Q\n1 1 1\n1 0 0\n0 1 0\n0 0 0\nDéfinition 1.7: 析取（disjunction）\n令 P, Q 为命题。我们用下列表格（真值表）定义命题“P 或 Q” （或“P 、Q 析取\n式”），记为 P ∨ Q：\nP Q P ∨Q\n1 1 1\n1 0 1\n0 1 1\n0 0 0\nDéfinition 1.8: 非（negation）\n设 P 为一个命题。语句 ¬P 读作“非 P ”，它的真值由如下表格（真值表）决定：\nP ¬P\n1 0\n0 1\nDéfinition 1.9\n设 P 、Q 为命题。蕴含（命题）P =⇒ Q（视为符号）读作“P 蕴含 Q”\n（或“若\nP ，则 Q”），它的真值由如下表格（真值表）决定："
   },
   {
    "n": 4,
    "head": [
     "Définition 1.10: 等价（equivalence, équivalence）",
     "Exemple 1.11"
    ],
    "text": "1 逻辑 4\nP Q P ⇒Q\n1 1 1\n1 0 0\n0 1 1\n0 0 1\nDéfinition 1.10: 等价（equivalence, équivalence）\n设 P 、Q 为命题。等价（命题）P ⇐⇒ Q（视为符号）读作“P 当且仅当 Q”，它\n的真值由如下表格（真值表）决定：\nP Q P ⇐⇒ Q\n1 1 1\n1 0 0\n0 1 0\n0 0 1\n自然语言的歧义性（需要用定义去理解，不能简单地用自然语言对应）。\nExemple 1.11\n将下列命题符号化：\n(1) 铁和氧化合，但铁和氮不化合。\n(2) 如果我下班早，就会去商店看看，除非我很累。\n(3) A 是数学系的学生，他住在312室或者313室。\n证明. (1) 令\n• P ：铁和氧化合。\n• Q：铁和氮不化合。\n则命题的符号化为：\nP ∧ Q.\n(2) 令\n• P ：我下班早。"
   },
   {
    "n": 5,
    "head": [
     "Exemple 1.12",
     "1.3 命题公式（proposition formula）"
    ],
    "text": "1 逻辑 5\n• Q：我去商店看看。\n• R：我很累。\n则命题的符号化为：\n(P ∧ ¬R) =⇒ Q.\n(3) 令\n• P ：A 是数学系的学生。\n• Q：A 住在312室。\n• R：A 住在313室。\n则命题的符号化为：\nP ∧ ((Q ∧ ¬R) ∨ (¬Q ∧ R)).\nExemple 1.12\n(1) 我们考虑下列命题:\n• P : 我付给他50元;\n• Q : 他给我一个蛋糕.\n考虑 (P ⇒ Q). 我们只考虑命题正不正确（是否发生），而不是很不合理。例如\n(i) 我没有付给他50元，但他给了我蛋糕，那么(P ⇒ Q)是正确的，因为Q发生\n了，尽管它在现实中没有道理。\n(2) 我们考虑下列命题:\n• P : 2+2=3;\n• Q : 今天是晴天.\n考虑 (P ⇒ Q). 命题 (P ⇒ Q)是正确的，尽管我们有一个多余的错误条件，但\n是我们不用它来得到Q。\n1.3 命题公式（proposition formula）\n给定两个命题 P 、Q，利用真值表，我们定义了“¬P ”、“P ∧ Q” 和“P ∨ Q”。另外，\n我们也定义了 ”P =⇒ Q” 和 ”P ⇔ Q”。可以证明后两个逻辑运算可以用前三个表示。"
   },
   {
    "n": 6,
    "head": [
     "Définition 1.13",
     "Remarque 1.14",
     "Exemple 1.15"
    ],
    "text": "1 逻辑 6\n注意到，在逻辑学里，我们只在意命题是否正确，而不在意它们具体表达的意思。我\n们可以把它们看成值为 0 或 1。例如，我们考虑命题：\n• P : ”今天下雨”,\n(¬P ) = ¬(”今天下雨”) ⇔ 1 ⇔ (”今天不下雨”).\nWe notice that students have problem to understand the conditional operator ”⇒”. Let\nus look at the following examples.\n当 P 、 Q 是命题变元而非命题，上述运算也可以定义在 P 、 Q上，从而得到“函数”。\n类似于算术，一个命题可以类比看成 Q （或 R）上的值，上述运算可以类比于Q （或 R）\n上的四则运算。在算术或代数中，我们有变元“x, y, · · · ” 以及公式“x + y”, “x · y” 等。\n前者就是命题变元，后者就是我们将介绍的命题公式。\n算术 逻辑\n值 0, 1, 21 , 0.5 − 54.3, · · · ”2 + 1 = 4” ”今天下雨”\n值的相等 1\n2\n= 0.5 ”2 + 1 = 3” ≡ ”一天有24小时”\n值的集合 Q (or R) {0, 1}\n变元 x, y, · · · P, Q, · · ·\n公式 ”x + y”, ” x·y\nz\n”, · · · ”P ∧ Q”, ”¬(P ⇒ Q)”, · · ·\nDéfinition 1.13\n一个 命题公式 （或 公式）是满足下列条件的符号串：\n(1) 真值 0, 1 (或命题) 是公式；\n(2) 命题变元 P , Q, · · · 是公式；\n(3) 如果 A 是公式，那么 ¬A 也是公式；\n(4) 如果 A, B 是公式，那么 (A ∧ B)、 (A ∨ B)、 (A ⇒ B)、 (A ⇔ B) 也是公式；\n(5) 只有有限次应用 (1)–(4) 构成的符号串才是命题公式。\nRemarque 1.14\n为了书写方便，我们会省掉最外层的括号以及 (¬A) 的括号，并规定 ¬ 的运算优先级\n高于其他。\nExemple 1.15\n• P Q =⇒ 、 P ¬Q、 P ∧ (¬Q)、(P ∧ (¬Q))、 P =⇒ Q =⇒ R"
   },
   {
    "n": 7,
    "head": [
     "Remarque 1.16",
     "Définition 1.17",
     "Définition 1.18",
     "Exemple 1.19: 反 证 法 （Proof by contradiction， Raisonnement par",
     "Définition 1.20",
     "Remarque 1.21"
    ],
    "text": "1 逻辑 7\nRemarque 1.16\n正如我们上述所说，一个含有 n 个命题变元 P1 , . . . , Pn 的命题公式 A 给出了一个函\n数\n{0, 1}n → {0, 1}.\nDéfinition 1.17\n设 A 为含有命题变元 P1 , . . . , Pn 的公式，给 P1 , . . . , Pn 指定一组真值，称为对 A 的\n一个 赋值 （或 真值指派）。\n公式 A 在一切可能得赋值下取得的值列成表，该表称为 A 的 真值表。\nDéfinition 1.18\n令 A 是一个命题公式。\n• 若 A 在任何一个赋值下的值都是真的，则称 A 为 重言式 （或 永真式）；\n• 若 A 在任何一个赋值下的值都假，则称 A 为 矛盾式 （或 永假式）；\n• 若 A 至少有一个赋值使其值为真，则称 A 为 可满足式。\nExemple 1.19: 反 证 法 （Proof by contradiction， Raisonnement par\nl’absurde）\n设 A 为一个命题公式，则公式 (((¬A) ⇒ 0) ⇒ A) 是一个重言式。\nA ¬A ((¬A) ⇒ 0) ((¬A) ⇒ 0) ⇒ A\n1 0 1 1\n0 1 0 1\nDéfinition 1.20\n设 A, B 为命题公式。如果 A ⇔ B 是一个重言式，则称 A 与 B（逻辑）等价，记作\nA ≡ B。\nRemarque 1.21\n两个命题公式 A, B 等价当且仅当它们具有相同的真值表。"
   },
   {
    "n": 8,
    "head": [
     "Exemple 1.22",
     "Proposition 1.23: 逻辑定律"
    ],
    "text": "1 逻辑 8\nExemple 1.22\n设 P, Q 为命题公式。则有：\n(i) (P =⇒ Q) ≡ (¬Q =⇒ ¬P );\n(ii) ¬P ∧ P ≡ 0, ¬P ∨ P ≡ 1.\nProposition 1.23: 逻辑定律\n设 P, Q, R 为命题公式。我们下列命题成立。\n• （结合律）\n((P ∨ Q) ∨ R) ≡ (P ∨ (Q ∨ R)),\n((P ∧ Q) ∧ R) ≡ (P ∧ (Q ∧ R)).\n• （分配律）\n((P ∨ Q) ∧ R) ≡ ((P ∧ R) ∨ (Q ∧ R)),\n((P ∧ Q) ∨ R) ≡ ((P ∨ R) ∧ (Q ∨ R)).\n• （De Morgan律）\n¬(P ∨ Q) ≡ (¬P ∧ ¬Q),\n¬(P ∧ Q) ≡ (¬P ∨ ¬Q).\n• （逆否命题）\n(P =⇒ Q) ≡ (¬Q =⇒ ¬P ).\n• （“ =⇒ ”传递性）\n(P =⇒ Q) ∧ (Q =⇒ R) =⇒ (P =⇒ R)\n是重言式 (≡ 1)。\n• （等价）\n(P ⇐⇒ Q) ≡ ((P =⇒ Q) ∧ (Q =⇒ P ))\n• （反证法）\n(¬P =⇒ 0) =⇒ P\n是重言式 (≡ 1)。"
   },
   {
    "n": 9,
    "head": [
     "Exercise 2.1",
     "2.1 集合的定义",
     "Définition 2.2: 集合（set, emsemble）"
    ],
    "text": "2 集合 9\n• （“ =⇒ ”分配律）\n((P ∨ Q) =⇒ R) =⇒ ((P =⇒ R) ∨ (Q =⇒ R))\n是重言式 (≡ 1)。\n• “重要”\n¬(P =⇒ Q) ≡ (P ∧ ¬Q)\n2 集合\n目标:\n• 集合的定义和表示方法，证明两个集合相等的思路\n• 集合的运算：∩（交集） ∪（并集） \\（差集） (·)c （补集）\n• 基本运算定律与证明思路\n• 笛卡尔积\n• 逻辑谓词及其否定\nExercise 2.1\n设想一位逻辑学家在你面前桌上放了四张卡片。每张卡片一面是数字，另一面是字\n母。朝上的那一面分别是 A、C、4、5。他断言：“如果一张卡片的一面是元音字母，\n那么另一面是偶数。” 若逻辑学家的断言成立，你至少需要翻开几张卡片来验证他的\n断言成立？翻哪几张？为什么？\n2.1 集合的定义\n集合论是现代数学的基础，它几乎与现代数学的每个分支均有联系。集合论的内容十\n分丰富，这里只概况介绍经典的集合论。\nDéfinition 2.2: 集合（set, emsemble）\n• 考查对象的全体称为 集合。其中每个对象称为集合的 元素。通常用大写英文字\n母表示集合，如：A、 B、X 等；用小写字母表示元素，如：a、b、x 等。\n• 一个集合 A 的元素个数称为 A 的 基数，记为 |A| （或 #A）。?\n• 令 A 是一个集合， a 是一个对象。我们用 a ∈ A 来表示 a 是 A 中的元素；用"
   },
   {
    "n": 10,
    "head": [
     "Mathshell 2.3: （Wikipidia）"
    ],
    "text": "2 集合 10\na ̸∈ A 来表示 a 不是 A 中的元素。\nMathshell 2.3: （Wikipidia）\n我们的定义是直观的经典定义，而非严格的数学定义。这个定义在20世纪初发生改变\n（见下述??），这一时期，集合论被严格定义。\n集 合 论 中 其 中 一 套 由Skolem最 后 整 理 的 公 理 系 统 （模 型 论）， 称 为 Zermelo-\nFraenkel集合论（ZF）。实际上，这个名称通常不包括历史上远比今天具争议性的\n选择公理，当包括了选择公理，这套系统被称为ZFC。\n• 外延公理（Axiom of extensionality）：令 A，B 为两个集合。那么 A = B 当且\n仅当对任意的 x ∈ A, 我们有 x ∈ B；对任意 y ∈ B，我们有 y ∈ A。\n• 分类公理（Axiom schema of specification）:给出任何集合及命题 P (x)，存在一\n个集合，其元素为原来集合中所有使 P (x) 成立的元素。\n• 配对公理（Axiom of pairing）：对任意集合 x, y，存在集合 {x, y} 其仅有元素为\nx 与 y。\n• 并集公理（Axiom of union）：每一个集合有一个并集。即对任意集合 x，存在\n集合 y，其元素正是 x 的元素的元素。（主要用于得到并集）\n• 空集公理：存在着一个没有任何元素的集合，我们记这个空集合为 ∅。可由分\n类公理得出。\n• 无穷公理（Axiom of infinity）：存在着一个集合 x 空集 ∅ 为其元素之一，且对\n于任何 x 中的元素 y，y ∪ {y} 也是 x 的元素。\n• 替代公理（Axiom schema of replacement）: 一个集合在一个映射（泛函谓词）\n下的像也是一个集合。\n• 幂集公理（Axiom of power set）：每一个集合有其幂集。即对于任何集合 x，存\n在一个集合 y，其元素是 x 的所有子集。\n• 正规公理（Axiom of regularity）：每一个非空集合 x，总有一元素 y 与 x 不相\n交。\n• 选择公理（Axiom of choice）：给出一个集合 x，其元素皆为互不相交的非空集，\n那总存在着一个集合 y（x 的一个选择集合）， x 的每一个元素都有且仅有一个\n元素属于 y。"
   },
   {
    "n": 11,
    "head": [
     "Remarque 2.4",
     "Mathshell 2.5"
    ],
    "text": "2 集合 11\n所以，ZFC集合公理中的集合是什么？只是元素，或者说符号（模型论 V = (V, ∈)）。\nZFC只通过公理告诉我们“集合能做什么”，而不回答“集合是什么”。\n由于外延公理，一般我们会要求集合中的元素两两互异（{1, 1} = {1}）。\nRemarque 2.4\n集合通常有两种表示方法：枚举法（列举法）和描述法。\n• 枚举法：\n– 有限集合： S = {a1 , . . . , an }， ∅ = {}。\n– 无限集合（可列集）：\nZ := {0, 1, −1, 2, −2, . . . },\nN := {0, 1, 2, 3, . . . }.\n对任意 k ∈ N，我们一般记\nN≥k := {k, k + 1, k + 2, . . . } = N>(k−1) .\n我们也记 N+ := N≥1 .\n• 描述法：E := {x | x 具有性质 P }。例如\n( )\nq\nQ := | p ∈ N≥1 , q ∈ Z, gcd(p, q) = 1 ,\np\nR := {x | x 是有理数或 x 是无理数} ,\n∅ = {x ∈ R | x2 + 1 = 0}.\n需要注意的是，上述 R 的定义（高中）是不严谨的（先有无理数还是实数？），\n其中一个严格的定义是下述《分析 I》的内容（目前不需要掌握）：\nR := {(an )n∈N≥1 | an ∈ Q, (an )n∈N≥1 是柯西列}/ ∼\n其中 ∼ 为柯西列上的等价关系。\nMathshell 2.5\n如果一个集合 S 能与自然数集 N 建立一一对应，称 S 是 可列集（可数集）。例如整\n数、有理数都是可数集；其元素可排成无限序列，但实数集不可列。"
   },
   {
    "n": 12,
    "head": [
     "Exemple 2.6: 罗素悖论",
     "Remarque 2.7",
     "Théorème 2.8: 空集公理 ∀x(x ̸∈ ∅)"
    ],
    "text": "2 集合 12\n康托1874年写信给戴德金，用对角线法证明|R| = |P (Z)|，说明了“直线上的点比自\n然数多”，这颠覆“无穷即无穷”的直觉。在1877年，他还证明了对任意 n ∈ N + ,\n|R| = |Rn |。他感叹：“我看到了它，却不敢相信！” (“Ich sehe es, aber ich glaube es\nnicht!”)。随后他提出“连续统假设”猜想：是否有介于|Z|和|R|的基数？（连续统假\n设，希尔伯特23个问题的第一个问题，由哥德尔(1940)与科恩(1963)完整解决）。\n下列罗素悖论是集合论不得不公理化的主要原因。\nExemple 2.6: 罗素悖论\n令 A 是所有集合的集合，\nB = {x ∈ A | x ̸∈ x}.\n则B ∈ B ⇐⇒ B ̸∈ B。\n证明. 只需证明左右命题相互蕴含。\n• 证明 B ∈ B =⇒ B ̸∈ B。若 B ∈ B，则由 B 的定义，我们有 B ̸∈ B。\n• 证明 B ̸∈ B =⇒ B ∈ B。若 B ̸∈ B，则由 B 的定义，我们有 B ∈ B。\nRemarque 2.7\n用罗素悖论的思路可以证明下列问题（第二章内容后再看）：\n令 A 是一个非空集合。证明：任意的映射 f : A → P(A) 不是双射。（P(A) 为 A 的\n幂集）\nThéorème 2.8: 空集公理 ∀x(x ̸∈ ∅)\n存在唯一一个没有元素的集合，用 ∅ 表示。\n证明. (不要求掌握)"
   },
   {
    "n": 13,
    "head": [
     "2.2 子集",
     "Définition 2.9: 子集（subsets, sous-emsemble）",
     "Remarque 2.10",
     "Exemple 2.11",
     "Proposition 2.12",
     "Définition 2.13",
     "Exemple 2.14"
    ],
    "text": "2 集合 13\n2.2 子集\nDéfinition 2.9: 子集（subsets, sous-emsemble）\n令 A、B 是两个集合。如果对任意 x ∈ A，都有 x ∈ B，则我们称 A 是 B 的一个 子\n集 （subset），记为 A ⊂ B。否则，我们记 A ̸⊂ B。\nRemarque 2.10\n由上述定义以及外延公理，对任意的两个集合 A、B，我们有 A = B 当且仅当 A ⊂\nB、 B ⊂ A。这是我们 证明两个集合相等的基本思路。\nExemple 2.11\n(1) 空集 ∅ 是任何集合的子集。\n（思考形式化证明，即从 ∀x(x ̸∈ ∅) 得到结论）\n(2) {1, 2, 3} ⊂ {1, 2, 3, 4}\nProposition 2.12\n集合的包含关系满足下列性质（偏序关系）：\n(1) （自反性）对任意的集合 A，我们有 A ⊂ A；\n(2) （反对称性）对任意的集合 A、B，如果 A ⊂ B，B ⊂ A，则 A = B；\n(3) （传递性）对任意的集合 A、 B、 C，如果 A ⊂ B 且 B ⊂ C，则 A ⊂ C。\nDéfinition 2.13\n令 A 是一个集合。我们把 A 的所有子集所组成的集合记为 P(A) （或 2A ）。\nExemple 2.14\n令 A = {1, 2, 3}. 则我们有\nP(A) = {∅, {1}, {2}, {3}, {1, 2}, {2, 3}, {1, 3}, {1, 2, 3}}."
   },
   {
    "n": 14,
    "head": [
     "2.3 集合的运算",
     "Définition 2.15",
     "Remarque 2.16",
     "Proposition 2.17: 基本运算定律"
    ],
    "text": "2 集合 14\n2.3 集合的运算\nDéfinition 2.15\n令 A, B 是两个集合。\n• 交集 A ∩ B: x ∈ A ∩ B 当且仅当 x ∈ A 且 x ∈ B。\n• 并集 A ∪ B : x ∈ A ∪ B 当且仅当 x ∈ A 或 x ∈ B。\n• 差集 A \\ B := {x ∈ A | x ̸∈ B}。\n• 补集 Ac : 这里 A 是某个集合 E 的子集，Ac := {x ∈ E | x ̸∈ A}。\nRemarque 2.16\n差集的符号比补集更广，它不需要包含关系。\nProposition 2.17: 基本运算定律\n• (交换律) 对任意的集合 A, B，我们有\nA ∩ B = B ∩ A 和 A ∪ B = B ∪ A.\n• (结合律) 对任意的集合 A, B, C，我们有\n(A ∩ B) ∩ C = A ∩ (B ∩ C) 和 (A ∪ B) ∪ C = A ∪ (B ∪ C).\n• (分配律) 对任意的集合 A, B, C, 我们有\nA ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C),\nA ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).\n• (De Morgan 律) 对任意的集合 E, 以及 E 的子集 A, B, 我们有\n(A ∩ B)c = Ac ∪ B c 和 (A ∪ B)c = Ac ∩ B c .\n• (双补律) 对任意的集合 E, 以及 E 的子集 A, 我们有\nA ∪ Ac = E 和 A ∩ Ac = ∅.\n证明. 我们只证明 (De Morgan 律)的第一个等式。令 E 是一个集合，A, B ⊂ E。证明\n(A ∩ B)c = Ac ∪ B c 只需证明 (A ∩ B)c ⊂ Ac ∪ B c 且 (A ∩ B)c ⊃ Ac ∪ B c 。"
   },
   {
    "n": 15,
    "head": [
     "Définition 2.18",
     "2.4 谓词逻辑",
     "Définition 2.19",
     "Remarque 2.20"
    ],
    "text": "2 集合 15\n• 证明 (A ∩ B)c ⊂ Ac ∪ B c 。令 x ∈ (A ∩ B)c ，即 x ∈ E，但 x ̸∈ A ∩ B。所以 x ̸∈ A 或\n者 x ̸∈ B，即 x ∈ Ac 或 x ∈ B c 。由并集的定义，我们有 x ∈ Ac ∪ B c 。上述过程对任\n意的 x ∈ (A ∩ B)c 都成立，所以 (A ∩ B)c ⊂ Ac ∪ B c 。\n• 证明 (A ∩ B)c ⊂ Ac ∪ B c 。令 x ∈ Ac ∪ B c ，则 x ∈ Ac 或 x ∈ B c 。若 x ∈ Ac ，即\nx ∈ E 但 x ̸∈ A，则 x ̸∈ A ∩ B。所以 x ∈ (A ∩ B)c 。类似地，若 x ∈ B c ，我们也\n有 x ∈ (A ∩ B)c 。从而无论哪种情况，我们都有 x ∈ (A ∩ B)c 。上述过程对任意的\nx ∈ Ac ∪ B c 都成立，所以 Ac ∪ B c ⊂ (A ∩ B)c 。\n综上所述，我们有 (A ∩ B)c = Ac ∪ B c 。\nDéfinition 2.18\n令 A, B 是两个集合。我们定义 A 和 B 的笛卡尔积为\nA × B := {(x, y) | x ∈ A, y ∈ B}.\n2.4 谓词逻辑\nDéfinition 2.19\n令 P (x) 为一个依赖于集合 E 中变量 x 的命题。\n• 如果对于任意 x ∈ E，命题 P (x) 都是真命题，则认为命题“∀x ∈ E, P (x)” 是\n真的。\n• 如果存在 x ∈ E 使得命题 P (x) 是真命题，则认为命题“∃x ∈ E, P (x)” 是真\n的。\n• 如果存在唯一的 x ∈ E 使得命题 P (x) 是真命题，则认为命题“∃!x ∈ E, P (x)”\n是真的。\n我们称 P (x) 为 谓词 (predicate)，称 E 为谓词 P (x) 的 体域 (domain of discourse)，\n称“∀” 为全称量词，称“∃” 为存在量词。\nRemarque 2.20\n容易看到，上述使用量词的命题的真值，首先应强调体域，\n“同一”命题在不同的体\n域可能有不同的符号形式。例如\nP (x) : x 是偶数.\n当 E = N, 命题“∀x ∈ E, P (x)” 是假命题，当 E = {2, 4, 6, 8} 时，命题“∀x ∈"
   },
   {
    "n": 16,
    "head": [
     "Exemple 2.21",
     "Proposition 2.22"
    ],
    "text": "2 集合 16\nE, P (x)” 是真命题。\n当没有指出谓词的体域时，一般认为体域为一切事物构成的集合。\nExemple 2.21\n令 E = {我们班的同学}。对 x ∈ E，令\n• P (x)：x 在期中考试及格。\n则下列命题用谓词逻辑表示为：\n(i) 我们班中，有人期中考不及格。\n∃x ∈ E, ¬P (x)\n(ii) 我们班中，只有一个人期中考不及格。\n∃!x ∈ E, ¬P (x)\n(iii) 我们班中，所有人期中考都及格。\n∀x ∈ E, P (x)\nProposition 2.22\n令 P (x) 为一个依赖于集合 E 中变量 x 的命题。则我们有\n• ¬(∀x ∈ E, P (x)) ⇐⇒ (∃x ∈ E, ¬P (x))；\n• ¬(∃x ∈ E, P (x)) ⇐⇒ (∀x ∈ E, ¬P (x))。\n证明. 我们只证明第一个等价。\n• 证明 ¬(∀x ∈ E, P (x)) =⇒ (∃x ∈ E, ¬P (x))。若 ¬(∀x ∈ E, P (x)) 是真命题（假\n命题的情况，显然有蕴含关系），即命题 (∀x ∈ E, P (x)) 是假命题，那么我们可以找\n到 x0 ∈ E 使得 x0 不满足命题 P (x0 )，即满足 ¬P (x)。根据定义，这说明了 (∃x ∈\nE, ¬P (x)) 是真命题。\n• 证明 (∃x ∈ E, ¬P (x)) =⇒ ¬(∀x ∈ E, P (x))。若 (∃x ∈ E, ¬P (x)) 是真命题，根据\n定义，我们可以找到 x0 ∈ E 使得命题 ¬P (x0 ) 成立，即命题 P (x0 ) 不成立。这说明\n(∀x ∈ E, P (x)) 是假命题，从而 ¬(∀x ∈ E, P (x)) 是真命题。"
   },
   {
    "n": 17,
    "head": [
     "Exemple 2.23"
    ],
    "text": "2 集合 17\nExemple 2.23\n写出下列命题的否命题：\n• ∃x ∈ R, ∀y ∈ R, x > y.\n• ∀x ∈ R, ∀y ∈ R, ((x > y) =⇒ (x2 > y 2 ))."
   }
  ]
 },
 {
  "file": "2.+maps+and+functions.pdf",
  "sha256": "fab0c6b7160886e3e5136c55ae85c10333930518f0b7cfcf3b567ca412c90ed5",
  "pages": [
   {
    "n": 1,
    "head": [
     "1.1 映射的定义",
     "Définition 1.1: 映射（map, application）",
     "Remarque 1.2"
    ],
    "text": "1 映射 1\n1 映射\n目标:\n• 映射的定义：定义域、陪域、像、原像\n• 单射、满射、双射的定义：证明给定的映射是单射、满射或双射\n• 映射的复合\n• 逆映射\n1.1 映射的定义\nDéfinition 1.1: 映射（map, application）\n一个从集合 E 到集合 F 的映射 f 是一个对应规则，它把 E 中的每一个元素对应到\nF 中唯一的一个元素。\n• 我们称 E 为映射 f 的定义域，称 F 为 f 的陪域；\n• 对于 x ∈ E，由 f 对应到 F 中的唯一元素 y ∈ F 称为 x 在 f 下的像，记\n作f (x)；此时也称 x 是 y 在 f 下的一个原像；\nn o\n• 集合 Γ = (x, f (x)) x ∈ E 称为 f 的图像；\n• 集合\nn o n o\nf (E) := y ∈ F ∃x ∈ E, y = f (x) = f (x) x ∈ E\n是 F 的一个子集，称为 f 的像集 （或逆像）；\n从 E 到 F 的映射 f 记作\nf : E → F, x 7→ f (x).\nRemarque 1.2\n由定义，给定两个映射 f : E → F, g : E ′ → F ′ ，证明 f = g，我们需要证明：\n• f, g 有相同的定义域和陪域，即 E = E ′ , F = F ′ ；\n• ∀x ∈ E, f (x) = g(x)。"
   },
   {
    "n": 2,
    "head": [
     "Exemple 1.3",
     "Définition 1.4",
     "Remarque 1.5"
    ],
    "text": "1 映射 2\nExemple 1.3\n下列映射是否相等：\n(i) f : R → R, x 7→ x2 ,\ng : R≥0 → R, x 7→ x2 。\n(ii) f : R → R, x 7→ sin(x),\ng : R → [−1, 1], x 7→ sin(x)。\n√\n(iii) f : R → R, x 7→ x2 ,\ng : R → R, x 7→ |x|。\nDéfinition 1.4\n令 f : E → F 为一个映射。令 A ⊂ E, B ⊂ F 为子集。\n• 集合\nn o n o\nf (A) := y ∈ F ∃x ∈ A, y = f (x) = f (x) x ∈ A\n是 F 的一个子集，称为映射 f 下 A 的像（集） 。特别地，我们把 f (E) 称为\nf 的值域，有时记为 Im(f )。\n• 集合\nn o\nf −1 (B) := x ∈ E f (x) ∈ B\n是 E 的一个子集，称为映射 f 下 B 的原像 （或逆像）\n（集） 。\nRemarque 1.5\n• 对任意的子集 B ⊂ F 和 x ∈ E，我们有 x ∈ f −1 (B) ⇐⇒ f (x) ∈ B。\n• 我们有 f −1 (∅) = ∅, f −1 (F ) = E。\n• 一般，我们可以记 f −1 (y) := f −1 ({y})。这与逆映射的符号一样，需要结合语境\n注意。"
   },
   {
    "n": 3,
    "head": [
     "Exemple 1.6",
     "1.2 单射、满射、双射",
     "Définition 1.7",
     "Remarque 1.8",
     "Exemple 1.9",
     "Remarque 1.10"
    ],
    "text": "1 映射 3\nExemple 1.6\n设 f : R → R, x 7→ x2 。我们有\nf ({−2, 2}) ={4},\nf ([−2, 2]) ={x2 | x ∈ [−2, 2]} = [0, 4].\n通过解方程或不等式，我们有\nf −1 (4) = f −1 ({4}) = {−2, 2},\nf −1 ([0, 4]) = {x ∈ R | x2 ∈ [0, 4]} = [−2, 2],\nf −1 ([−2, 4]) = {x ∈ R | x2 ∈ [−2, 4]} = [−2, 2],\n1.2 单射、满射、双射\nDéfinition 1.7\n令 f : E → F 是一个映射。我们称f 是\n• 单的（单射），如果 ∀x1 , x2 ∈ E， (f (x1 ) = f (x2 )) =⇒ (x1 = x2 )；\n• 满的（满射），如果 ∀y ∈ B，∃x ∈ A，y = f (x)；\n• 一一对应的（双射），如果 f 既是单的也是满的。\nRemarque 1.8\n映射 f 的单满性与集合 E, F 有很大关系。\nExemple 1.9\n设 E 是一个集合，我们有映射\nE → E, x 7→ x.\n称为 E 的 恒等映射，记成 idE 或 1E 。恒等映射是一个双射。\nRemarque 1.10\n注意到对任意的映射 f : E → F , g : D → E，我们有\nf ◦ idE = f, idE ◦g = g."
   },
   {
    "n": 4,
    "head": [
     "Exemple 1.11",
     "Remarque 1.12",
     "Définition 1.13: 复合映射"
    ],
    "text": "1 映射 4\nExemple 1.11\n证明映射\nf : R2 → R2 ,\n(x, y) 7→ (x + y, x − y)\n是双射。\n证明. • 证明 f 是单射。令 (x1 , y1 ), (x2 , y2 ) ∈ R2 使得 f (x1 , y1 ) = f (x2 , y2 )，即\n\n x1 + y 1 = x2 + y 2 ,\n\n1 − y1 = x2 − y2 .\nx\n\n两式相加可得 2x1 = 2x2 ，从而我们有 x1 = x2 , y1 = y2 ，即 (x1 , y1 ) = (x2 , y2 )。\n上述结论对任意的 (x1 , y1 ), (x2 , y2 ) ∈ R2 成立，所以 f 是单射。\n• 证明 f 是满射。令 (a, b) ∈ R2 。我们考虑 f (x, y) = (a, b)，即\n\nx + y = a,\n.\n\nx−y =b\n解得 (x, y) = ( a+b\n2\n, a−b\n2\n)。从而我们有 f ( a+b\n2\n, a−b\n2\n)。上述结论对任意的 (a, b) ∈ R2\n成立，所以 f 是满射。\nRemarque 1.12\n证明一个映射 f : E → F 是单射或满射的格式：\n• （单射）令 x1 , x2 ∈ E 使得 f (x1 ) = f (x2 )。\n（然后证明 x1 = x2 ）\n• （满射）令 y ∈ F 。我们考虑 f (x) = y。（然后解方程，看是否有解）\nDéfinition 1.13: 复合映射\n令 f : E → F, g : F → G 是两个映射。我们定义\ng ◦ f : E → G, x 7→ g(f (x)),\n称为 f 和 g 的复合（复合映射）。"
   },
   {
    "n": 5,
    "head": [
     "Exemple 1.14",
     "Proposition 1.15: 结合律"
    ],
    "text": "1 映射 5\nExemple 1.14\n设映射\nf : R → R, x 7→ x + 3;\ng : R → R, x 7→ 2x.\n则复合映射 g ◦ f 与 f ◦ g 分别为\ng ◦ f : R → R, (g ◦ f )(x) = g(f (x)) = g(x + 3) = 2(x + 3) = 2x + 6;\nf ◦ g : R → R, (f ◦ g)(x) = f (g(x)) = f (2x) = 2x + 3.\n显然 ∀x ∈ R, (g ◦ f )(x) ̸= (f ◦ g)(x)。由此可知，映射的复合没有交换律，即\ng ◦ f ̸= f ◦ g.\nProposition 1.15: 结合律\n设 f : E → F, g : F → G, h : G → H 为映射。则\nh ◦ (g ◦ f ) = (h ◦ g) ◦ f\n证明. 注意到 h ◦ (g ◦ f ) 和 (h ◦ g) ◦ f 的定义域均为 E，陪域均为 H，故只需验证它们在任\n意元素 x ∈ F 上的作用相同。\n对任意 x ∈ E，\n\u0010 \u0011 \u0010 \u0011\n(h ◦ g) ◦ f (x) = (h ◦ g) f (x) （复合定义）\n\u0012 \u0010 \u0011\u0013\n= h g f (x) （复合定义）\n\u0010 \u0011 \u0012 \u0013\nh ◦ (g ◦ f ) (x) = h (g ◦ f )(x) （复合定义）\n\u0012 \u0010 \u0011\u0013\n= h g f (x) （复合定义）\n因此\n\u0010 \u0011 \u0010 \u0011\n(h ◦ g) ◦ f (x) = h ◦ (g ◦ f ) (x), ∀x ∈ E,\n从而\n(h ◦ g) ◦ f = h ◦ (g ◦ f )."
   },
   {
    "n": 6,
    "head": [
     "Définition 1.16: 逆映射",
     "Remarque 1.17",
     "Proposition 1.18"
    ],
    "text": "1 映射 6\nDéfinition 1.16: 逆映射\n令 f : E → F 是一个映射。我们称另一个映射 g : F → E 是 f 的 逆映射，如果\ng ◦ f = idE , f ◦ g = idF .\n此时我们记 g 为 f −1 。\nRemarque 1.17\n逆映射如果存在，那么它是唯一的。实际上，如果 g, h : F → E 是 f 的两个逆映射，\n由映射复合的结合律，我们有\ng = g ◦ idF = g ◦ (f ◦ h) = (g ◦ f ) ◦ h = idE ◦h = h.\nProposition 1.18\n令 f : E → F 为一个映射。我们有下面的等价条件：\n• f 是双射；\n• f 存在逆映射。\n实际上，如果 f 是双射，那么对于任意的 y ∈ F , 存在唯一 x ∈ E 使得 f (x) = y。我们\n定义g(x) := y。因此，我们有一个映射 g : F → E。不难证明 g ◦f = idA , f ◦g = idB 。\n证明. “=⇒” 设 f 为双射。对任意的 y ∈ F ，由于 f 是满射，存在 x ∈ E 使得 f (x) = y。\n因为 f 是单射，我们这样的 x 是唯一的，记为 g(y)。由此，我们定义一个映射 g : F → E。\n根据定义，对任意 x ∈ E，我们有\n(g ◦ f )(x) = g(f (x)) = x\n最后一个等式是由 g 的定义。从而我们有 g ◦ f = idE 。对任意 y ∈ E，根据 g的定义，我们\n有 f(g(y))=y。从而我们有 f ◦ g = idF 。故 g 即为所求逆映射。\n“⇐=” 设存在 g : F → E 使\ng ◦ f = idE 且 f ◦ g = idF .\n• 单射：若 f (x1 ) = f (x2 )，则\nx1 = (g ◦ f )(x1 ) = g(f (x1 )) = g(f (x2 )) = (g ◦ f )(x2 ) = x2 .\n• 满射：对任意 y ∈ F ，\ny = (f ◦ g)(y) = f (g(y)) ⇒ y 有原像 g(y) ∈ E."
   },
   {
    "n": 7,
    "head": [
     "Remarque 1.19",
     "Exemple 1.20",
     "Exercise 1.21: 思考",
     "Proposition 1.22"
    ],
    "text": "2 函数（一元实函数） 7\n因此 f 为双射。\nRemarque 1.19\n只有 g ◦ f = idE 或 f ◦ g = idF 并不足以说明 g 是 f 的逆映射.\nExemple 1.20\nf : R → R≥0 , x 7→ |x|;\ng : R≥0 → R, x 7→ x.\n则我们有 f ◦ g = idR≥0 , 但 g ◦ f ̸= idR .\nExercise 1.21: 思考\n令 f : E → F 是一个映射。则下列结论成立。\n(i) f 是单射 ⇐⇒ 存在 g : F ◦ E 使得 g ◦ f = idE ；\n(ii) f 是满射 ⇐⇒ 存在 h : F ◦ E 使得 f ◦ h = idF 。\nProposition 1.22\n令f : E → F ，g : F → G是两个双射。则\n(g ◦ f )−1 = f −1 ◦ g −1 .\n证明. （练习）\n2 函数（一元实函数）\n目标:\n• 定义和表示：函数，定义域，陪域，值域，反函数\n• 函数的运算：加、减、乘、除、复合\n• 性质：有界性，单调性，奇偶性，周期性\n• 基本初等函数： 常值函数 （c） , 幂函数 （xn ） , 指数函数 （ax , exp(x)） ,对数函数\n（loga (x), ln(x)）, 三角函数（sin(x), cos(x), tan(x)）, 反三角函数（arcsin(x), arccos(x),\narctan(x)）（定义域？）。"
   },
   {
    "n": 8,
    "head": [
     "2.1 函数的定义",
     "Définition 2.1",
     "Remarque 2.2"
    ],
    "text": "2 函数（一元实函数） 8\n2.1 函数的定义\nDéfinition 2.1\n令 f : E → F 是一个映射。如果 E, F ⊂ R，则称 f 为（一元实）函数。如果 f 是双\n射，那么我们称 f 的逆映射为 f 的反函数。\n对函数 y = f (x)，我们称 x 为自变量，称 y 为因变量。\nRemarque 2.2\n函数一般有如下的表示方法：\n• 分段表示：例如，\n– 令 E ⊂ R 的一个子集，我们定义指示函数 χE : R → {0, 1} （或记为 1E ）\n如下： \n1\n\n如果 x ∈ E,\nχE (x) = \n0 如果 x ̸∈ E.\n– 我们定义符号函数 sgn : R → {0, 1, −1} （或记为 1E ）如下：\n\n1 如果 x > 0,\n\n\n\n\n\n\nsgn(x) = 0 如果 x = 0,\n\n\n−1 如果 x < 0.\n\n\n– 我们定义 取整函数 为 [·] : R → Z, x 7→ n，这里 n 是满足 n ≤ x < n + 1\n的整数。（有时也记为 ⌊·⌋，下取整函数）\n• 隐式表示：F (x, y) = 0 （显式：y = f (x)）。\n例如，圆的标准方程 x2 + y 2 = r2 ，注意它不是函数，但\nx2 + y 2 = r 2 , y ≥ 0\n可以表示函数。\n• 参数表示：引入第三个变量 t，\n\nx = x(t),\n\ny = y(t),\n"
   },
   {
    "n": 9,
    "head": [
     "2.2 函数的性质"
    ],
    "text": "2 函数（一元实函数） 9\nt ∈ [a, b]。令\nE := {x(t) ∈ R | t ∈ [a, b]},\nF := {y(t) ∈ R | t ∈ [a, b]},\n则上述参数方程对应函数 f : E → F, x(t) 7→ y(t)。\n2.2 函数的性质"
   },
   {
    "n": 10,
    "head": [
     "Définition 2.3",
     "Exemple 2.4"
    ],
    "text": "2 函数（一元实函数） 10\nDéfinition 2.3\n设函数 f : E → F ，这里 E, F ⊂ R。\n(1) （有界性）\n• 上界： 若 ∃ M ∈ R，使得 ∀ x ∈ E, f (x) ≤ M ，则称 f 在 E 上有上界。\n• 下界： 若 ∃ m ∈ R，使得 ∀ x ∈ E, f (x) ≥ m，则称 f 在 E 上有下界。\n• 有界： 若 ∃ K > 0，使得 ∀ x ∈ E, |f (x)| ≤ K，则称 f 在 E 上有界。\n(2) （单调性）\n• 单调递增： 若 ∀ x1 , x2 ∈ E, x1 < x2 ⇒ f (x1 ) ≤ f (x2 )。\n• 单调递减： 若 ∀ x1 , x2 ∈ E, x1 < x2 ⇒ f (x1 ) ≥ f (x2 )。\n• 严格单调递增： 若 ∀ x1 , x2 ∈ E, x1 < x2 ⇒ f (x1 ) < f (x2 )。\n• 严格单调递减： 若 ∀ x1 , x2 ∈ E, x1 < x2 ⇒ f (x1 ) > f (x2 )。\n(3) （奇偶性）\n• 偶函数： 若 E 关于原点对称（即 x ∈ E ⇒ −x ∈ E），且 ∀ x ∈ E, f (−x) =\nf (x)。\n• 奇函数： 若 E 关于原点对称（即 x ∈ E ⇒ −x ∈ E），且 ∀ x ∈ E, f (−x) =\n−f (x)。\n(4) （周期性） 若存在常数 T > 0，使得\n(i) ∀ x ∈ E, x + T ∈ D；\n(ii) ∀ x ∈ E, f (x + T ) = f (x)；\n则称 f 为周期函数，T 称为它的一个周期。最小满足上述条件的 T 称为最小正\n周期。\nExemple 2.4\nf (x) = sin x"
   },
   {
    "n": 11,
    "head": [
     "Exemple 2.5"
    ],
    "text": "2 函数（一元实函数） 11\n1. 有界性\n| sin x| ≤ 1 (∀x ∈ R) =⇒ 有界，上界 1, 下界 − 1.\n2. 单调性\n整体不单调；局部单调区间：\n\u0012 \u0013 \u0012 \u0013\n− π2 + 2kπ, π2 + 2kπ 严格递增, π\n2\n+ 2kπ, 3π\n2\n+ 2kπ 严格递减, k ∈ Z.\n3. 奇偶性\nsin(−x) = − sin x ⇒ 奇函数.\n4. 周期性\nsin(x + 2π) = sin x =⇒ 2π 是最小正周期.\nExemple 2.5\n狄利克雷函数 D(x) 的定义如下：\n\n1, x ∈ Q,\n\n\nD(x) =\n0,\n\nx∈\n/ Q.\n\n性质一览\n• 有界：0 ≤ D(x) ≤ 1。\n• 周期：任意 T ∈ Q+ 都是周期，无最小正周期。\n• 不单调。\n• 偶函数：D(−x) = D(x)。"
   },
   {
    "n": 12,
    "head": [
     "2.3 初等函数",
     "Définition 2.6",
     "Remarque 2.7: （选读）",
     "Remarque 2.8"
    ],
    "text": "3 等价关系与（集合）基数 12\n2.3 初等函数\nDéfinition 2.6\n由下列六类基本初等函数经过有限次四则运算（加、减、乘、除）和复合运算所得到\n的函数，称为初等函数。\n六类基本初等函数\n(i) 常值函数 f (x) = C, C ∈ R.\n(ii) 幂函数 f (x) = xα , α ∈ R.\n(iii) 指数函数 f (x) = ax , a > 0, a ̸= 1.\n(iv) 对数函数 f (x) = loga x, a > 0, a ̸= 1.\n(v) 三角函数 sin x, cos x, tan x, cot x, sec x, csc x.\n(vi) 反三角函数 arcsin x, arccos x, arctan x, arccot x.\nRemarque 2.7: （选读）\n• 初等函数在其自然定义域内连续（ =⇒ 可积）。\n• 分段函数（如符号函数、取整函数）不是初等函数。\n• 初等函数的导数仍是初等函数；但其原函数（不定积分）未必是初等函数。\nRemarque 2.8\n反三角函数的自然定义域与主值范围\n函数 定义域 值域\nh i\ny = arcsin x [−1, 1] − π2 , π2\ny = arccos x [−1, 1] [0, π]\n\u0010 \u0011\ny = arctan x (−∞, +∞) − π2 , π2\ny = arccot x (−∞, +∞) (0, π)\n3 等价关系与（集合）基数\n目标:"
   },
   {
    "n": 13,
    "head": [
     "3.1 等价关系",
     "Définition 3.1",
     "Exemple 3.2",
     "Exemple 3.3"
    ],
    "text": "3 等价关系与（集合）基数 13\n• 二元关系、等价关系的定义，证明等价关系\n• 有限集的基数以及对应的公式\n3.1 等价关系\nDéfinition 3.1\n一个集合 E 上的一个二元关系 R 是 E ×E 的一个子集。在这种情况下，元素 (x, y) ∈\nR 通常写作 xRy。\nExemple 3.2\n设 f : E → E。则图像 {(x, f (x)) ∈ E × E | x ∈ E} ⊂ E × E 是一个二元关系。\nExemple 3.3\n设某公司的员工集合\nE = {a, b, c, d, e, f, g},\n其中\n• a 是 CEO；\n• {b, d, e} 是技术部（b 是技术总监，d, e 是他的下属）；\n• {c, f, g} 是产品部（c 是产品总监，f, g 是她的下属）。\n我们有下列关系：\n• 关系 1（直属上下级）\nR1 = {(a, b), (a, c), (b, d), (b, e), (c, f ), (c, g)}\n• 关系 2（同部门（等价关系））\nR2 = {(a, a), (b, b), (d, d), (e, e), (b, d), (d, b), (b, e), (e, b), (d, e), (e, d), . . . }\n• 关系 3（午餐搭子）\nR3 = {(d, e), (e, d), (f, g), (g, f ), (a, b), (b, a)}"
   },
   {
    "n": 14,
    "head": [
     "Définition 3.4",
     "Exemple 3.5",
     "Définition 3.6: 等价类，商集",
     "Remarque 3.7",
     "Remarque 3.8: （选读）"
    ],
    "text": "3 等价关系与（集合）基数 14\nDéfinition 3.4\n设 E 是一个集合，R 是 E 上的一个二元关系。我们说 R 是一个等价关系，如果它\n满足以下三个性质：\n(1) 自反性：∀x ∈ E，xRx；\n(2) 对称性：∀x, y ∈ E 2 , (xRy =⇒ yRx)；\n(3) 传递性：∀(x, y, z) ∈ E 3 , (xRy ∧ yRy =⇒ xRz)；\nExemple 3.5\n设 f : E → E。则图像 {(x, f (x)) ∈ E × E | x ∈ E} ⊂ E × E 是一个等价关系 ⇐⇒\nf = idE 。\nDéfinition 3.6: 等价类，商集\n设 E 是一个集合，∼ 是 E 上的一个等价关系。设 e ∈ E。我们定义 e 关于关系 ∼ 的\n等价类是如下集合\nCl(e)(= [e]) := {x ∈ E | x ∼ e}.\n所有等价类的集合记作 E/ ∼，称为 E 关于 ∼ 的商集。\nRemarque 3.7\n注意 E/ ∼⊂ P(E)。\nRemarque 3.8: （选读）\n我们有一个典范映射\nπ : E → E/ ∼,\ne 7→ [e].\n则 (E/ ∼, π) 由如下泛性质刻画：对于任意 (D, f )，其中 D 是一个集合且 f : E → D\n满足\n∀(x, y) ∈ E 2 , (x ∼ y) =⇒ (f (x) = f (y)),"
   },
   {
    "n": 15,
    "head": [
     "Exemple 3.9",
     "Exemple 3.10"
    ],
    "text": "3 等价关系与（集合）基数 15\n则存在唯一的映射 g : E/ ∼→ D 使得 f = g ◦ π，即如下图表\nE π / E/ ∼\nf\n\u000f | ∃!g\nD\n是交换的。（请证明这一点）\nExemple 3.9\n设 E = {x1 , · · · , x180 } 是所有大一学生的集合。我们知道学生被分成若干班级（例如，\n1班由 x1 , · · · , x30 组成，2班由 x31 , · · · , x60 组成，等等）。我们在 E 上定义关系 ∼ 如\n下：对于任意 x, y ∈ E,\nx ∼ y ⇐⇒ x 和 y 是同班同学。\n则（我们可以证明）\n• ∼ 是一个等价关系，\n• x1 的等价类是\n[x1 ] = {x1 , · · · , x30 } = [x2 ],\n• 商集 E/ ∼ 是\n{[x1 ], [x31 ], [x61 ], [x91 ], [x121 ], [x151 ]}\nExemple 3.10\n我们考虑 E = Z 并设 d ∈ N>0 。我们在 Z 上定义关系 ∼ 如下：对于任意 n, m ∈\nZ, n ∼ m 当且仅当 n − m ∈ dZ，即 d | (n − m)。则\n• ∼ 是一个等价关系，\n• 并且商集为\nZ/dZ := Z/ ∼= {dZ, 1 + dZ, · · · , (d − 1) + dZ},\n其中对于 a ∈ {0, 1, · · · , d − 1}，a + dZ := {a + dq | q ∈ Z}。此外 a + dZ ̸= b + dZ\n除非 a = b（我们有一个双射 Z/ ∼→ {0, 1, · · · , d}。）\n证明. • 自反性：对于任意 x ∈ Z，我们有 x − x = 0 ∈ dZ，即 d | 0，所以 x ∼ x。\n• 对称性：设 x, y ∈ Z。如果 x ∼ y，即 d | (x − y)，则 d | (y − x)，所以 y ∼ x。"
   },
   {
    "n": 16,
    "head": [
     "Remarque 3.11",
     "Exemple 3.12"
    ],
    "text": "3 等价关系与（集合）基数 16\n• 传递性：设 x, y, z ∈ Z。如果 x ∼ y, y ∼ z，即 x−y ∈ dZ, y−z ∈ dZ，则存在 n1 , n2 ∈ Z\n使得 x − y = dn1 , y − z = dn2 。所以 x − z = (x − y) + (y − z) = d(n1 + n2 ) ∈ dZ。因\n此 x ∼ z。\n由上述讨论可知，∼ 是 Z 上的一个等价关系。\n还需证明 Z/ ∼= {dZ, 1 + dZ, · · · , (d − 1) + dZ}。证明分为两部分。\n• “⊃” 我们将证明 a + dZ, a = 0, · · · , d − 1 是 ∼ 的等价类。设 a ∈ {0, · · · , d − 1}。我们\n断言 [a] = a + dZ。事实上，设 x ∈ [a]，则 x − a ∈ dZ，即存在 n ∈ Z 使得 x − a = dn。\n所以 x = a + dn ∈ a + dZ。由于我们的陈述对任意 x ∈ [a] 成立，我们有 [a] ⊂ a + dZ。\n反之，设 x ∈ a + dZ，即 x = a + dn 对于某个 n ∈ Z。则 x − a = dn ∈ dZ，所以\nx ∼ a，且 x ∈ [a]。由于我们的陈述对任意 x ∈ a + dZ 成立，我们有 a + dZ ⊂ [a]。因\n此 [a] = a + dZ。这意味着集合 a + dZ, a = 0, · · · , d − 1 是 ∼ 的等价类。\n• “⊂” 我们将证明每个等价类 [x] ∈ Z/ ∼，存在 a ∈ {0, · · · , d − 1} 使得 [x] = a + dZ。\n设 x ∈ Z，且 a ∈ {0, 1, · · · , d − 1} 是 x 除以 d 的余数，即 x = dq + a 对于某个 q ∈ Z。\n我们断言 [x] = a + dZ。事实上，设 w ∈ [x]，即存在 n ∈ Z 使得 w − x = dn，则\nw = x + dn = a + d(q + n) ∈ a + dZ。所以 w ∈ a + dZ。由于我们的陈述对任意 w ∈ [x]\n成立，我们有 [x] ⊂ a + dZ。反之，设 w ∈ a + dZ，即 w = a + dn 对于某个 n ∈ Z。\n则 w − x = (a + dn) − (dq + a) = d(n − q) ∈ dZ。所以 w ∼ x，即 w ∈ [x]。由于我们\n的陈述对任意 w ∈ a + dZ 成立，我们有 a + dZ ⊂ [x]。因此 [x] = a + dZ。\n设 a, b ∈ {0, 1, · · · , d − 1}。如果 a + dZ = b + dZ，则 a ∈ b + dZ。所以存在 n ∈ Z 使得\na = b + dn，即 a − b = dn。注意到 0 ≤ |a − b| < d，所以 0 ≤ d|n| < d。这意味着 n = 0。\n因此 a = b。由逆否命题，如果 a ̸= b，则 a + dZ ̸= b + dZ。\nRemarque 3.11\n如果 d = 3，则 Z/ ∼= {3Z, 1 + 3Z, 2 + 3Z}。\nExemple 3.12\n设 f : E → F 是一个映射。我们在 E 上定义关系 ∼ 如下：对于任意 x, y ∈ E，x ∼ y\n当且仅当 f (x) = f (y)。则\n• ∼ 是一个等价关系，\n• 并且商集为\nE/ ∼= {f −1 (b) | b ∈ f (E)}.\n此外，f −1 (b1 ) ̸= f −1 (b2 ) 除非 b1 = b2 。\n（因此 f 诱导一个双射 E/ ∼→ Im(f )。）"
   },
   {
    "n": 17,
    "head": [
     "Exercise 3.13",
     "Exercise 3.14: Kenneth Rosen, P646, Ex3",
     "Lemma 3.15"
    ],
    "text": "3 等价关系与（集合）基数 17\nExercise 3.13\n设 ∼ 是 N × N 上的一个关系定义如下。对于 (a, b), (c, d) ∈ N × N，(a, b) ∼ (c, d) 当\n且仅当 a + d = b + c。\n(i) 证明 ∼ 是一个等价关系。\n(ii) 对于任意 t ∈ Z，设\nSt := {(a, b) ∈ N × N | a − b = t}.\n证明\n(N × N)/ ∼= {St | t ∈ Z}.\n此外，St1 ̸= St2 除非 t1 = t2 。\n（因此我们有双射 (N × N)/ ∼→ Z, Cl(a, b) 7→\na − b。）\nExercise 3.14: Kenneth Rosen, P646, Ex3\n集合 {f : Z → Z} 上的哪些关系是等价关系？确定其他关系缺少的等价关系性质。\n(a) {(f, g) | f (1) = g(1)}\n(b) {(f, g) | (f (0) = g(0)) ∨ (f (1) = g(1))}\n(c) {(f, g) | ∀x ∈ Z, f (x) − g(x) = 1}\n(d) {(f, g) | ∃C ∈ Z, ∀x ∈ Z, f (x) − g(x) = C}\n(e) {(f, g) | (f (0) = g(1)) ∧ (f (1) = g(0))}\nLemma 3.15\n设 E 是一个集合，∼ 是 E 上的一个等价关系。则以下陈述成立：\n• ∀A ∈ E/ ∼, A ̸= ∅；\n• ∀A, B ∈ (E/ ∼)2 , (A ̸= B) ⇒ (A ∩ B = ∅)；\n• A = E。\nS\nA∈E/∼\n证明. • 设 A ∈ E/ ∼。存在 e ∈ E 使得 A = [e]。注意到 e ∈ [e]，所以 A = [e] ̸= ∅。由\n于我们的陈述对任意 A ∈ E/ ∼ 成立，第一条性质成立。\n• 设 A, B ∈ E/ ∼。存在 x, y ∈ E 使得 A = [x], B = [y]。如果 A ∩ B ̸= ∅，则存"
   },
   {
    "n": 18,
    "head": [
     "Remarque 3.16",
     "Définition 3.17",
     "Exemple 3.18",
     "Exercise 3.19",
     "Exercise 3.20"
    ],
    "text": "3 等价关系与（集合）基数 18\n在 z ∈ A ∩ B = [x] ∩ [y]，即 z ∼ x 且 z ∼ y。设 w ∈ A = [x]，即 w ∼ x。由于\nx ∼ z, z ∼ y，我们有 w ∼ y。所以 w ∈ [y] = B。该陈述对任意 w ∈ A 成立，所以\nA ⊂ B。反之，我们可以类似地证明 B ⊂ A。因此 A = B。由于我们的陈述对任意\nA, B 成立，由逆否命题，第二条性质成立。\n• 由于 E/ ∼⊂ P(E)，我们有 A ⊂ E。反之，设 e ∈ E。则 e ∈ [e] ∈ E/ ∼。\nS\nA∈E/∼\n所以 e ∈ A。由于我们的陈述对任意 e ∈ E 成立，我们有 E ⊂\nS S\nA。因此\nA∈E/∼ A∈E/∼\nA = E。\nS\nA∈E/∼\nRemarque 3.16\n一个有用的观察是 (x ∼ y) ⇐⇒ ([x] = [y]) ⇐⇒ ([x] ∩ [y] ̸= ∅)。\n• 假设 x ∼ y。设 z ∈ [x]，即 z ∼ x，则\n一个等价关系可以用一个划分来描述。\nDéfinition 3.17\n设 E 是一个集合，划分 U 是 E 的一个子集，满足\n• ∀A ∈ U, A ̸= ∅；\n• ∀A, B ∈ U 2 , (A ̸= B) ⇒ (A ∩ B = ∅)；\n• A = E。\nS\nA∈U\nExemple 3.18\n我们考虑 Exemple 3.10（d ∈ N>0 ）。我们在 Z 上有一个划分 {dZ, 1 + dZ, · · · , (d −\n1) + dZ}：\nd−1\nZ= (a + dZ) = dZ ∪ (1 + dZ) ∪ · · · ∪ (d − 1 + dZ).\n[\na=0\nExercise 3.19\n集合 {1, 2, 3} 的所有可能划分是什么？\nExercise 3.20\nKenneth Rosen, P648, 45"
   },
   {
    "n": 19,
    "head": [
     "Théorème 3.21"
    ],
    "text": "3 等价关系与（集合）基数 19\nThéorème 3.21\n设 E 是一个集合。则存在一个双射\n{E 上的等价关系} → {E 的划分},\n∼ 7→ E/ ∼,\n(x ∼ y ⇐⇒ (∃A ∈ U, x, y ∈ A)) ←[ U\n证明. 设 S 为 E 上的等价关系的集合，T 为 E 的划分的集合。由 Lemma 3.15，我们有如\n下映射：\nφ : S → T,\n∼ 7→ E/ ∼,\n反之，给定一个划分 U，我们可以在 E 上定义关系 ∼U 如下：对于任意 x, y ∈ E，x ∼U y\n当且仅当存在 A ∈ U 使得 x, y ∈ A。我们断言 ∼U 是一个等价关系。设 x, y, z ∈ E。\n• （自反性）由于 x ∈ E = A，存在 A ∈ U 使得 x ∈ A，所以 x ∼U x。\nS\nA∈U\n• （对称性）如果 x ∼U y，则存在 A ∈ U 使得 x, y ∈ A，所以 y ∼U x。\n• （传递性）如果 x ∼U y, y ∼U z，则存在 A, B ∈ U 使得 x, y ∈ A，y, z ∈ B。所以\ny ∈ A ∩ B。特别地，A ∩ B ̸= ∅。由于 U 是划分，A ∩ B ̸= ∅ 意味着 A = B。所以\nx, y, z ∈ A = B。因此 x ∼U z。\n我们考虑如下映射\nψ : T → S,\nU 7→∼U .\n还需证明 ψ ◦ φ = idS 和 φ ◦ ψ = idT 。设 ∼∈ S 且 ∼′ := ψ(φ(∼))。为了证明 ∼=∼′ 在 E 上\n成立，设 x, y ∈ E。则\nx ∼ y ⇐⇒ [x] = [y]\n⇐⇒ x, y 属于 E/ ∼ 中的同一个等价类\n⇐⇒ ∃A ∈ E/ ∼, x, y ∈ A\n⇐⇒ x ∼′ y.\n因此 ∼=∼′ = ψ(φ(∼)) 在 E 上成立。由于我们的陈述对任意 ∼ 在 E 上成立，ψ ◦ φ = idS 。\n设 U ∈ T 。为了证明 U = E/ ∼U ，设 A ∈ U。我们取 x ∈ A ̸= ∅。由定义，我们有 A ⊂ [x]。"
   },
   {
    "n": 20,
    "head": [
     "Remarque 3.22",
     "Exercise 3.23",
     "3.2 基数",
     "Définition 3.24",
     "Remarque 3.25: （选读）",
     "Exemple 3.26: （选做）",
     "Exemple 3.27"
    ],
    "text": "3 等价关系与（集合）基数 20\n反之，对于任意 y ∈ [x]，∃B ∈ U, x, y ∈ B。由于 U 是划分且 x ∈ A ∩ B，所以 A = B\n且 y ∈ A。因此 [x] ⊂ A。所以 A = [x] ∈ E/ ∼U 。由于我们的陈述对任意 A ∈ U 成立，\n我们有 U ⊂ E/ ∼U 。设 [x] ∈ E/ ∼U ，存在 A ∈ U 使得 x ∈ A。由上述讨论，我们知道\n[x] = A ∈ U。所以 E/ ∼U ⊂ U。因此 U = E/ ∼U ，即 U = φ(ψ(U))。由于我们的陈述对任\n意 U ∈ T 成立，我们有 φ ◦ ψ = idT 。\nRemarque 3.22\n该定理意味着在 E 上给定一个等价关系等价于给定一个划分。它们是等价的。当我\n们谈论一个等价关系时，你马上知道我们有一个对应的划分。\nExercise 3.23\nKenneth Rosen, P648, 47\n3.2 基数\nDéfinition 3.24\n设 E, F 是集合。如果存在一个双射 ϕ : E → F ，则称 E，F 有相同的基数，记作\ncard(E) = card(F )（或 |E| = |F |，或 #E = #F ）。\n如果存在一个整数 n 使得 E 和 {1, 2, · · · , n} 有相同的基数，则称 E 是有限的。\nRemarque 3.25: （选读）\n基数关系是一个等价关系。设 S 为所有集合的集合。我们可以将一个集合的基数视\n为 S/ ∼ 中的一个元素。此外，我们有一个单射\nN → S/ ∼, n 7→ Cl(J1, nK).\n设 Sfin 为所有有限集合的集合。则我们有一个双射 N ↔ Sfin / ∼ (⊂ S/ ∼)。\nExemple 3.26: （选做）\n设 E 是一个集合。则 card(E) ≤ card(P(E))。\n我们主要讨论有限集合的基数。\nExemple 3.27\ncard(Jm, nK) = m − n + 1。"
   },
   {
    "n": 21,
    "head": [
     "Proposition 3.28",
     "Remarque 3.29",
     "Proposition 3.30",
     "Corollaire 3.31"
    ],
    "text": "3 等价关系与（集合）基数 21\nProposition 3.28\n设 E 是一个有限集合。则它的基数是唯一的。\n证明. 设 n ̸= m ∈ N。假设 E 有基数 n 和基数 m。则存在双射 f : E → J1, nK 和 g : E →\nJ1, mK。于是我们有一个双射 h := f ◦ g −1 : J1, mK → J1, nK，这是不可能的。所以只有一个\n基数。\nRemarque 3.29\n注意到 card(E) ≥ 0。此外，card(E) = 0 当且仅当 E = ∅。\nProposition 3.30\n设 A，B 是一个集合 E 的两个子集。则\n(1) card(A) = card(E) − card(Ac ),\n(2) card(B \\ A) = card(B) − card(A ∩ B)。\n（注意 B \\ A = B ∩ Ac ）\n证明. (1) 设 n := card(A) 和 m := card(Ac )。所以存在双射 ϕ1 : AJ1, mK, ϕ2 : Ac → J1, nK。\n我们定义\nϕ : E → J1, m + nK,\n\nϕ1\n\nx ∈ A，\nx 7→ \nϕ (x) + m x ∈ Ac 。\n2\n则 ϕ 是双射。所以\ncard(E) = m + n = card(A) + card(Ac ).\n这证明了 (1)。\n(2) 只需将 (1) 应用于 B 和 A ∩ B。注意到 B \\ A 是 A ∩ B 在 B 中的补集。\nCorollaire 3.31\n设 F 是一个集合，且 E ⊂ F 。则 card(E) ≤ card(F )。等号成立当且仅当 E = F 。\n证明. 设 E c 为 E 在 F 中的补集。由 Proposition 3.30 (1)，我们有\ncard(F ) = card(E c ) + card(E).\n所以 card(F ) ≥ card(E)。"
   },
   {
    "n": 22,
    "head": [
     "Proposition 3.32"
    ],
    "text": "3 等价关系与（集合）基数 22\n为了证明等价性。“⇐=” 显然，如果 E = F ，则 card(E) = card(F )。 “=⇒” 如果\ncard(E) = card(F )，我们有 card(E c ) = 0。所以 E c = ∅，因此\nE = F.\nProposition 3.32\n设 A 和 B 是有限集合。\n(1) 我们有\ncard(A ∪ B) = card(A) + card(B) − card(A ∩ B)\n特别地，如果 A ∩ B = ∅，则\ncard(A ∪ B) = card(A) + card(B).\n(2) 我们有\ncard(A × B) = card(A) × card(B)\n证明. (1) 设 E := A∪B。注意到 A 在 E 中的补集是 A\\B（即 Ac = E ∩Ac = (A∪B)∩Ac =\nB ∩ Ac = B \\ A）。由 Proposition 3.30\ncard(E) =card(A) + card(Ac )\n=card(A) + card(B \\ A)\n=card(A) + card(B) − card(A ∩ B).\n(2) 设 m := card(A), n := card(B)。为了证明 (2)，只需证明在 J1, mK × J1, mK →\nJ1, mnK 之间存在一个双射。事实上，我们有映射\nJ1, mK × J1, mK → J1, mnK,\n(k, l) 7→ k + (l − 1)m.\n它是双射。练习"
   },
   {
    "n": 23,
    "head": [
     "Remarque 3.33",
     "Exemple 3.34",
     "Théorème 3.35: 基数、单射与满射"
    ],
    "text": "3 等价关系与（集合）基数 23\nRemarque 3.33\n容斥原理\nn\nAi ) = (−1)card(I)+1 card( Ai )\n[ X \\\ncard(\ni=1 ∅̸=I⊂J1,nK i∈I\nn\n= (−1)k+1\nAi )\nX X \\\ncard(\nk=1 I⊂J1,nK,card(I)=k i∈I\nn\n= card(Ai ) − card(Ai ∩ Aj ) + card(Ai ∩ Aj ∩ Ak )\nX X X\ni=1 1⩽i<j⩽n 1⩽i<j<k⩽n\n− · · · + (−1)n+1 card(A1 ∩ · · · ∩ An ).\nExemple 3.34\n确定集合 {0, 1, 2} × {1, 3} 和 {0, 1, 2, 3} ∪ {1, 3, 5} 的基数。\nThéorème 3.35: 基数、单射与满射\n设 f : E → F 是有限集合之间的映射。如果 card(E) = card(F )，则以下三个性质等\n价：\n(a) f 是单射；\n(b) f 是满射；\n(c) f 是双射。\n证明. • ”(a)=⇒(b)” 假设 f 是单射。由单射性，card(E) = card(f (E))。此外，由于\ncard(E) = card(F )，我们有 card(f (E)) = card(F )。由 Corollaire 3.31，我们有\nf (E) = F ，所以 f 是满射。\n• ”(b)=⇒(c)” 假设 f 是满射。为了证明 f 是双射，只需证明 f 是单射。对于所有 x, y ∈\nE，我们定义 x ∼ y ⇐⇒ f (x) = f (y)。则 ∼ 是一个等价关系。由构造，card(E/ ∼\n) = card(f (E)) = card(F )（见 Exemple 3.12）。所以 card(E/ ∼) = card(E)。这意\n味着每个等价类只包含一个元素，即对于任意 b ∈ F ，有 card(f −1 (b)) = 1。所以 f\n是单射。\n• ”(c)=⇒(a)” 显然，如果 f 是双射，则 f 是单射。"
   },
   {
    "n": 24,
    "head": [
     "Théorème 3.36",
     "Théorème 3.37"
    ],
    "text": "3 等价关系与（集合）基数 24\nThéorème 3.36\n设 E 是一个有限集合，{Ai }1≤i≤k 是 E 的一个划分。则\nk\ncard(E) = card(Ai )\nX\ni=1\n证明. 我们对 k 进行归纳证明。\n• 当 k = 1 时，这是显然的。\n• 当 k > 1 时，我们假设该陈述对 k − 1 成立。则 {Ai }1≤i≤k−2 ∪ {Ak−1 ∪ Ak } 是 E 的一\n个基数为 k − 1 的划分。由 Proposition 3.32 (1)，我们有\ncard(Ak−1 ∪ Ak ) = card(Ak−1 ) + card(Ak ).\n由归纳假设，我们有\nk−2\ncard(E) = card(Ai ) + card(Ak−1 ∪ Ak )\nX\ni=1\nk−2\n= card(Ai ) + card(Ak−1 ) + card(Ak )\nX\ni=1\nk\n= card(Ai ).\nX\ni=1\n所以该陈述对 k 成立。因此该定理普遍成立。\nThéorème 3.37\n设 E 是一个集合，且 n = card(E)。则 P(E) 的基数是 2n 。\n证明. 设 p ∈ {0, · · · , n}。我们设 Cp = {A ⊂ E, card(A) = p}。集合 {Cp | 0 ≤ p ≤ n} 是\nP(E) 的一个划分。则\nn\ncard(E) = card(Cp ).\nX\np=0\n\u0010 \u0011 \u0010 \u0011\n我们有 card(Cp ) = n\n。所以 card(E) = n\n= (1 + 1)n = 2n 。\nPn\np p=0 p"
   }
  ]
 },
 {
  "file": "3.+trigonometric+functions+and+complex+numbers.pdf",
  "sha256": "b64fc303d8869cae8a087c8f4b432f543572ffe7acf2daeb9af5f56b78205040",
  "pages": [
   {
    "n": 1,
    "head": [
     "1.1 三角函数",
     "Mathshell 1.1"
    ],
    "text": "1 三角函数与反三角函数 1\n1 三角函数与反三角函数\n目标:\n• 三角函数的定义、图像以及基本性质\n• 回忆毕达哥拉斯恒等式\n• 回忆和差角公式、和差化积公式、积化和差公式、万能变换\n• 反三角函数的定义\n1.1 三角函数\nMathshell 1.1\n我们描述角度，一般分为下列的角度制和弧度制。\n• （角度制）将圆周定为 360◦ ，则\n1\n1◦ = 周角.\n360\n起源于古巴比伦的 60 进制系统，符合人类对周天的直观认知（如一年约 360\n天）。适合直观描述与日常应用，例如，工程测量、导航。\n• （弧度制）设圆半径为 r，对圆心角 θ 所对弧长为 s，则\ns\nθ (rad) = .\nr\n（rad 表示弧度）当 r = 1 时，θ = s。弧度制反映几何本质（弧长/半径），揭\n示三角函数的本质规律。在弧度制下，三角函数的自变量为“纯数”（无量纲），\n直接适用微积分公式。\n• （转换关系）\n180◦ = π rad.\n数学上，我们一般使用弧度表示角度。"
   },
   {
    "n": 2,
    "head": [
     "Définition 1.2: 锐角三角函数"
    ],
    "text": "1 三角函数与反三角函数 2\nDéfinition 1.2: 锐角三角函数\n在直角三角形ABC中（C = π2 ），对于锐角A，定义：\n对边 a\nsin A = =\n斜边 c\n邻边 b\ncos A = =\n斜边 c\n对边 a\ntan A = =\n邻边 b\n邻边 b\ncot A = =\n对边 a\n斜边 c\nsec A = =\n邻边 b\n斜边 c\ncsc A = =\n对边 a\nA\nθ\nc\nb\nC a B\n• 正角：逆时针旋转形成的角\n• 负角：顺时针旋转形成的角\ny\n正角\nx\n负角\n若 θ 是钝角，甚至大于 π，三角函数应如何定义？"
   },
   {
    "n": 3,
    "head": [
     "Définition 1.3: 单位圆定义"
    ],
    "text": "1 三角函数与反三角函数 3\nDéfinition 1.3: 单位圆定义\n在直角坐标系中，设角α的终边与单位圆交于点P (x, y)，则定义：\nsin α = y\ncos α = x\ny\ntan α = (x ̸= 0)\nx\nx\ncot α = (y ̸= 0)\ny\n1\nsec α = (x ̸= 0)\nx\n1\ncsc α = (y ̸= 0)\ny\ny\nP (cos α, sin α)\nsin α\nα\nx\ncos α\n函数 定义域 值域\nsin x R [−1, 1]\ncos x R [−1, 1]\ntan x {x | x ̸= π2 + kπ, k ∈ Z} R\ncot x {x | x ̸= kπ, k ∈ Z} R"
   },
   {
    "n": 4,
    "head": [
     "Proposition 1.4: 三角函数的性质",
     "Remarque 1.5"
    ],
    "text": "1 三角函数与反三角函数 4\nProposition 1.4: 三角函数的性质\n函数 有界性 单调性（一个周期内） 奇偶性 最小正周期\nh i\nsin x −1 ≤ sin x ≤ 1 在 − π2 , π2 上严格增 奇 2π\ncos x −1 ≤ cos x ≤ 1 在 [0, π] 上严格减 偶 2π\n\u0010 \u0011\ntan x 无界：(−∞, +∞) 在 − π2 , π2 上严格增 奇 π\ncot x 无界：(−∞, +∞) 在 (0, π) 上严格减 奇 π\nn o\nsec x |sec x| ≥ 1 在 [0, π] \\ π\n2\n上严格增 偶 2π\nh i\ncsc x |csc x| ≥ 1 在 − π2 , π2 \\{0} 上严格减 奇 2π\nRemarque 1.5\n• 正弦函数 y = sin x\ny\ny = sin x\n1\nx\n−2π −π π 2π\n−1\n性质：\n– 定义域：R，值域：[−1, 1]\n– 周期：2π，奇函数\n– 零点：x = kπ, k ∈ Z\n– 最大值点：x = π2 + 2kπ\n– 最小值点：x = 3π\n2\n+ 2kπ\n• 余弦函数 y = cos x"
   },
   {
    "n": 5,
    "head": [],
    "text": "1 三角函数与反三角函数 5\ny y = cos x\n1\nx\n−2π −π π 2π\n−1\n性质：\n– 定义域：R，值域：[−1, 1]\n– 周期：2π，偶函数\n– 零点：x = π2 + kπ\n– 最大值点：x = 2kπ\n– 最小值点：x = π + 2kπ\n• 正切函数 y = tan x\ny\ny = tan x\n2\nx\n−π − π2 π π\n2\n−2\n性质：\n– 定义域：{x | x ̸= π2 + kπ}，值域：R\n– 周期：π，奇函数\n– 零点：x = kπ\n– 渐近线：x = π2 + kπ"
   },
   {
    "n": 6,
    "head": [
     "1.2 三角函数的基本恒等式",
     "Théorème 1.6: 毕达哥拉斯恒等式",
     "Théorème 1.7: 和差角公式"
    ],
    "text": "1 三角函数与反三角函数 6\n1.2 三角函数的基本恒等式\nThéorème 1.6: 毕达哥拉斯恒等式\nsin2 θ + cos2 θ = 1\n1 + tan2 θ = sec2 θ\n1 + cot2 θ = csc2 θ\n（相似三角形证明）\n函数 π\n2\n±α π±α 3π\n2\n±α 2π ± α\nsin cos α ∓ sin α − cos α ± sin α\ncos ∓ sin α − cos α ± sin α cos α\ntan ∓ cot α ± tan α ∓ cot α ± tan α\n口诀：“奇变偶不变，符号看象限”\n下面我们回忆高中的公式（都不用记忆）。\nThéorème 1.7: 和差角公式\nsin(α + β) = sin α cos β + cos α sin β\nsin(α − β) = sin α cos β − cos α sin β\ncos(α + β) = cos α cos β − sin α sin β\ncos(α − β) = cos α cos β + sin α sin β\ntan α + tan β\ntan(α + β) =\n1 − tan α tan β\ntan α − tan β\ntan(α − β) =\n1 + tan α tan β"
   },
   {
    "n": 7,
    "head": [
     "Théorème 1.8: 和差化积公式",
     "Théorème 1.9: 积化和差公式",
     "Théorème 1.10: 万能变换"
    ],
    "text": "1 三角函数与反三角函数 7\nThéorème 1.8: 和差化积公式\nα+β\n! !\nα−β\nsin α + sin β = 2 sin cos\n2 2\nα+β\n! !\nα−β\nsin α − sin β = 2 cos sin\n2 2\nα+β\n! !\nα−β\ncos α + cos β = 2 cos cos\n2 2\nα+β\n! !\nα−β\ncos α − cos β = −2 sin sin\n2 2\nThéorème 1.9: 积化和差公式\n1\nsin α cos β = [sin(α + β) + sin(α − β)]\n2\n1\ncos α sin β = [sin(α + β) − sin(α − β)]\n2\n1\ncos α cos β = [cos(α + β) + cos(α − β)]\n2\n1\nsin α sin β = − [cos(α + β) − cos(α − β)]\n2\nThéorème 1.10: 万能变换\n令\nα\nt = tan , (−π < α < π 或取主值)\n2"
   },
   {
    "n": 8,
    "head": [
     "Remarque 1.11",
     "Remarque 1.12: 辅助角公式"
    ],
    "text": "1 三角函数与反三角函数 8\n则\n2t\nsin α =\n1 + t2\n1 − t2\ncos α =\n1 + t2\n2t\ntan α = (t2 ̸= 1)\n1 − t2\n1 − t2\ncot α = (t ̸= 0)\n2t\n1 + t2\nsec α = (t2 ̸= 1)\n1 − t2\n1 + t2\ncsc α = (t ̸= 0)\n2t\n证明. 我们只证明 sin α 的情况。我们有 sin α2 = t cos α2 。另外一方面，由二倍角公式，我们\n有\nα α α\nsin α = 2 sin cos = 2t cos2 .\n2 2 2\n注意到 cos12 α − 1 = t2 ，从而有\n2\nα 2t\nsin α = 2t cos2 = .\n2 1 + t2\nRemarque 1.11\n毕达哥拉斯恒等式以及万能变换，经常在计算积分中出现。\nRemarque 1.12: 辅助角公式\n对任意正实数 a, b 及任意角 θ，有\n√ b\na sin θ + b cos θ = a2 + b2 sin(θ + α), 其中 α = arctan .\na\n√\n证明. 令 R = a2 + b2 ，则\n!\na b\na sin θ + b cos θ = R sin θ + cos θ .\nR R"
   },
   {
    "n": 9,
    "head": [
     "1.3 反三角函数",
     "Définition 1.13: 反三角函数",
     "Remarque 1.14",
     "Exemple 1.15"
    ],
    "text": "1 三角函数与反三角函数 9\nb\n取 α = arctan ，则\na\na b\ncos α = , sin α = .\nR R\n于是\na sin θ + b cos θ = R(cos α sin θ + sin α cos θ) = R sin(θ + α).\n1.3 反三角函数\nDéfinition 1.13: 反三角函数\n• 函数 y = sin x 在 [− π2 , π2 ] 上的反函数称为 反正弦函数，记作：\nπ π\n\u0014 \u0015\ny = arcsin x, x ∈ [−1, 1], y∈ − ,\n2 2\n• 函数 y = cos x 在 [0, π] 上的反函数称为反余弦函数，记作：\ny = arccos x, x ∈ [−1, 1], y ∈ [0, π]\n• 函数 y = tan x 在 (− π2 , π2 ) 上的反函数称为反正切函数，记作：\nπ π\n\u0012 \u0013\ny = arctan x, x ∈ R, y∈ − ,\n2 2\nRemarque 1.14\n注意反三角函数的值域。例如\n7π π π π\n\u0012 \u0012 \u0013\u0013 \u0012 \u0013\narctan tan = ∈ − , .\n3 3 2 2\nExemple 1.15\n计算 cos(arctan x), cos(arcsin x), tan(arcsin x) （用 x 的代数运算表示）。\n\u0010 \u0011\n证明. • （计算 cos(arctan x)）设 θ = arctan x，则 tan θ = x 且 θ ∈ − π2 , π2 。注意到\n1\ncos θ = √ ,\n1 + tan2 θ\n则\n1 1\ncos(arctan x) == q =√ .\n1 + (tan(arctan x))2 1 + x2"
   },
   {
    "n": 10,
    "head": [
     "Exemple 1.16"
    ],
    "text": "2 复数 10\nh i\n• （计算 cos(arcsin x)）设 ϕ = arcsin x，则 sin ϕ = x 且 ϕ ∈ − π2 , π2 。注意到\nq\ncos ϕ = 1 − sin2 ϕ,\n则 q √\ncos(arcsin x) = 1 − (sin(arcsin x))2 = 1 − x2 .\n\u0010 \u0011\n• （计算 tan(arcsin x)）设 ϕ = arcsin x，则 sin ϕ = x 且 ϕ ∈ − π2 , π2 。由上述结果，我\n们有\nsin ϕ x\ntan ϕ = =√\ncos ϕ 1 − x2\n即\nx\ntan(arcsin x) = √ .\n1 − x2\nExemple 1.16\n证明：对任意 x ∈ [−1, 1]，我们有 arccos x + arcsin x = π2 。\n\u0014 \u0015\n证明. 令 x ∈ [−1, 1]，设 θ = arcsin x，则 sin θ = x, θ ∈ − π2 , π2 . 由于 cos θ ≥ 0 在此区间，\n有 q √\ncos θ = 1 − sin2 θ = 1 − x2 .\n考虑 arccos x 的定义：arccos x 是 [0, π] 内唯一满足 cos φ = x 的角。由\nπ\n\u0012 \u0013\ncos − θ = sin θ = x,\n2\n且 π2 − θ ∈ [0, π]（因为 θ ∈ [− π2 , π2 ]），故\nπ\narccos x = − θ.\n2\n因此\nπ π\n\u0012 \u0013\narccos x + arcsin x = −θ +θ = .\n2 2\n2 复数\n目标:\n• 复数的定义以及表示方式（相互转化）\n• 复数运算的基本性质\n• 欧拉公式及其应用（三角函数和解方程）"
   },
   {
    "n": 11,
    "head": [
     "2.1 复数的定义与表示",
     "Définition 2.1: 虚数单位",
     "Définition 2.2: 复数",
     "Remarque 2.3",
     "Remarque 2.4"
    ],
    "text": "2 复数 11\n2.1 复数的定义与表示\n实数集 R 足以处理许多问题，但它有一个根本的局限性：不存在实数 x 使得 x2 =\n−1。\n为了克服这一局限性，我们通过引入一个名为 虚数单位 的新数来扩展实数系。\nDéfinition 2.1: 虚数单位\n虚数单位，记作 i，定义为：\ni2 = −1\n√\n相应地，i = −1。\nDéfinition 2.2: 复数\n一个复数 z 是一个可以写成以下形式的数：\nz = a + bi\n其中 a 和 b 是实数。\n• a 称为 z 的实部，记作 Re(z)。\n• b 称为 z 的虚部，记作 Im(z)。\n注意到 b = Im(z) = 0 时，z 是实数，即 z ∈ R。当 b ̸= 0 时，我们称 z 为虚数；进\n一步地，若 a = Im(z) = 0，我们称 z = bi 为纯虚数。\n所有复数的集合用 C 表示。\nRemarque 2.3\n注意到我们引入 i 与 R 没有任意“线性关系”，即 a + bi = 0 当且仅当 a = b = 0。\nRemarque 2.4\n由上述注记，我们可以证明下述映射\nR2 →C,\n(a, b) 7→a + bi\n为双射。由此可知一个复数 z = a + bi 由一对实数 (a, b) 唯一确定。因此我们可以在\n一个二维平面上表示它们，这个平面称为复平面。\n• 横轴（实轴）表示实部。"
   },
   {
    "n": 12,
    "head": [
     "Exemple 2.5",
     "Définition 2.6: 模",
     "Définition 2.7: 辐角"
    ],
    "text": "2 复数 12\n• 纵轴（虚轴）表示虚部。\nIm\nz = a + bi\nb\na Re\n在复平面上，点 z = a + bi 可以用其到原点的距离和与正实轴的夹角来定位。\nExemple 2.5\n• 3 + 2i （实部为 3，虚部为 2）\n• 5 （可视为 5 + 0i，是实数）\n• −4i （可视为 0 − 4i，是纯虚数）\nDéfinition 2.6: 模\n复数 z = a + bi 的模（或绝对值），记作 |z|，定义为：\n√\n|z| = a2 + b 2\n它表示 z 到原点的距离。\nDéfinition 2.7: 辐角\n−\n→\n复数 z = a + bi 的辐角，记作 arg(z)，是正实轴与向量 Oz 之间的夹角（以弧度为单\n位）。它满足：\nb\ntan(θ) =\na\n并且需要根据 a, b 的符号确定象限。通常取主值 arg(z) ∈ (−π, π]。\n下面我们将定义复数的四则运算。"
   },
   {
    "n": 13,
    "head": [
     "Définition 2.8",
     "Remarque 2.9",
     "Mathshell 2.10: （选读）",
     "Exemple 2.11"
    ],
    "text": "2 复数 13\nDéfinition 2.8\n设 z1 = a + bi, z2 = c + di。\n• 共轭： z1 的共轭复数定义为 z1 = a − bi。\n• 加法/减法： (a + bi) ± (c + di) = (a ± c) + (b ± d)i\n• 乘法： (a + bi)(c + di) = (ac − bd) + (ad + bc)i （应用分配律并利用 i2 = −1）\nz1 a + bi (a + bi)(c − di) (ac + bd) + (bc − ad)i\n• 除法： = = = （分子分母同时\nz2 c + di (c + di)(c − di) c2 + d 2\n乘以分母的共轭）\nRemarque 2.9\n由定义，不难证明复数的加法和乘法具有结合律和交换律，即对任意 z1 , z2 , z3 ∈ C，\n我们有\n• z1 + z2 = z2 + z1\n• (z1 + z2 ) + z3 = z1 + (z2 + z3 )\n• z1 z2 = z2 z1\n• (z1 z2 )z3 = z1 (z2 z3 )\nMathshell 2.10: （选读）\n有了四则运算，我们才能用来求方程组的解。我们有下列“代数基本定理”：\n• 每个非常数的复系数多项式至少有一个复数根。等价地，一个 n 次复系数多项\n式恰好有 n 个根（计入重数）。\n(复数域 C 是代数闭域。)\nExemple 2.11\n考虑方程\nx2 + 4x + 8 = 0.\n判别式\n∆ = 42 − 4 · 1 · 8 = 16 − 32 = −16 < 0,\n故方程无实根。"
   },
   {
    "n": 14,
    "head": [
     "Proposition 2.12"
    ],
    "text": "2 复数 14\n由求根公式得共轭复根\n√\n−4 ± −16 −4 ± 4i\nx= = = −2 ± 2i.\n2 2\n因此两个复数解为\nx1 = −2 + 2i, x2 = −2 − 2i.\n我们有下列的性质。\nProposition 2.12\n设 z, z1 , z2 ∈ C。\n(i) z1 = z2 ⇐⇒ Re(z1 ) = Re(z2 ), Im(z1 ) = Im(z2 ).\n(ii) z ∈ R ⇐⇒ z = z.\nz ∈ iR ⇐⇒ z = −z.\n(iii) z1 + z2 = z 1 + z 2 ,\nRe(z1 + z2 ) = Re(z1 ) + Re(z2 ),\nIm(z1 + z2 ) = Im(z1 ) + Im(z2 )\n(iv) z1 · z2 = z 1 · z 2\n\u0010 \u0011 z1\nz1\nz2\n= (z2 ̸= 0)\nz2\n√\n(v) |z| = zz.\n(vi) |z| = 0 ⇐⇒ z = 0.\n(vii) |z1 · z2 | = |z1 | · |z2 |,\nz1 |z1 |\n= (z2 ̸= 0).\nz2 |z2 |\n(viii) |z1 + z2 | ≤ |z1 | + |z2 |\n|z1 − z2 | ≥ ||z1 | − |z2 ||\n证明. 设 z = a + bi, z1 = a1 + b1 i, z2 = a2 + b2 i。\n(i) 由定义（i 与 R 线性无关） z1 − z2 = (a1 − a2 ) + i(b1 − b2 ) = 0 当且仅当实部、虚部同\n时为零。"
   },
   {
    "n": 15,
    "head": [
     "z 1 · z 2 = (a1 − ib1 )(a2 − ib2 )"
    ],
    "text": "2 复数 15\n(ii) 若 z = z，则 ⇒ b = 0，因此 z ∈ R；反之显然。\n若 z = −z，即 a − ib = −a − ib，则 a = 0，因此 z ∈ iR；反之亦然。\n(iii) 直接展开：\nz1 + z2 = (a1 + a2 ) + i(b1 + b2 ) = (a1 + a2 ) − i(b1 + b2 ) = (a1 − ib1 ) + (a2 − ib2 ) = z 1 + z 2 .\n实部、虚部分别对应相加即得后两式。\n(iv) 我们有\nz1 z2 = (a1 + ib1 )(a2 + ib2 )\n= (a1 a2 − b1 b2 ) + i(a1 b2 + a2 b1 )\n= (a1 a2 − b1 b2 ) − i(a1 b2 + a2 b1 ).\n另一方面\nz 1 · z 2 = (a1 − ib1 )(a2 − ib2 )\n= (a1 a2 − b1 b2 ) − i(a1 b2 + a2 b1 ).\n两式相等，故 z1 z2 = z 1 · z 2 。\n对 z2 ̸= 0，利用已证的乘积性质，我们有\nz1 z1\n\u0012 \u0013\n· z2 = · z2 = z1 ,\nz2 z2\n则\nz1 z1\n\u0012 \u0013\n= .\nz2 z2\n(v) 写 z = a + ib，则\nzz = (a + ib)(a − ib) = a2 + b2 = |z|2\n√\n从而有 |z| = zz.\n(vi) 我们有\n|z| = 0 ⇐⇒ a2 + b2 = 0 ⇐⇒ a = b = 0 ⇐⇒ z = 0.\n(vii) 利用 (v)：\n|z1 z2 |2 = (z1 z2 )(z1 z2 ) = z1 z 1 · z2 z 2 = |z1 |2 |z2 |2\n则 |z1 z2 | = |z1 | |z2 |。\n商的情形同理：\nz1 2 z1 z1 z1 z 1 |z1 |2\n= · = =\nz2 z2 z2 z2 z 2 |z2 |2\n则 z1\nz2\n= |z 1|\n|z2 |\n。"
   },
   {
    "n": 16,
    "head": [
     "Exemple 2.13",
     "2.2 欧拉公式",
     "Remarque 2.14"
    ],
    "text": "2 复数 16\n(viii) 先证主不等式。考虑内积形式：\n|z1 +z2 |2 = (z1 +z2 )(z 1 +z 2 ) = |z1 |2 +|z2 |2 +2Re(z1 z 2 ) ≤ |z1 |2 +|z2 |2 +2|z1 ||z2 | = (|z1 |+|z2 |)2 ,\n取平方根即得 |z1 + z2 | ≤ |z1 | + |z2 |。反向不等式：把 z1 = (z1 − z2 ) + z2 代入已证不等\n式得\n|z1 | ≤ |z1 − z2 | + |z2 |\n即\n|z1 − z2 | ≥ |z1 | − |z2 |.\n同理 |z1 − z2 | ≥ |z2 | − |z1 |，合起来即\n|z1 − z2 | ≥ |z1 | − |z2 | .\nExemple 2.13\n求 z = 7−i\n2+i\n的实部和虚部。\n证明. 分子分母同乘分母的共轭：\n2+i 7+i (2 + i)(7 + i) 14 + 2i + 7i + i2 14 − 1 + 9i 13 + 9i\nz= · = = = = .\n7−i 7+i 72 + 12 50 50 50\n故\n13 9\nRez = , Im z = .\n50 50\n2.2 欧拉公式\nRemarque 2.14\n回顾高中自然常数 e 的定义：把 1 元钱存入银行，年利率 100%，结算周期越来越密，\n一年后本息和为\n1\n\u0012 \u0013n\nAn = 1 + .\nn"
   },
   {
    "n": 17,
    "head": [
     "lim 1 + .",
     "Définition 2.15",
     "Remarque 2.16"
    ],
    "text": "2 复数 17\n结算周期 本息和 An\n一年一次 2\n半年一次 2.25\n一季一次 ≈ 2.4414\n一月一次 ≈ 2.6130\n一日一次 ≈ 2.7146\n实时结算（n → ∞） e ≈ 2.71828\n我们有\n1\n\u0012 \u0013n\ne := n→∞\nlim 1 + .\nn\n由于我们尚未涉及到微积分，我们用欧拉公式来定义 eiθ .\nDéfinition 2.15\n对任意 θ ∈ R，我们定义\neiθ := cos θ + i sin θ.\n对任意 z = x + iy ∈ C，我们定义\nez = ex+iy := ex · eiy .\n所以我们定义了一个映射\nC →C\nz 7→ez .\nRemarque 2.16\n注意到：\n(i) f : C → C, e 7→ ez 是 g : R → R, x 7→ ex 的“延拓”，即对任意 x ∈ R，我们\n有 f (x) = g(x)。\n(ii) 对任意 z ∈ C，ez ̸= 0。"
   },
   {
    "n": 18,
    "head": [
     "Mathshell 2.17: （选读）",
     "lim 1 + ."
    ],
    "text": "2 复数 18\nMathshell 2.17: （选读）\n（ez 的另一种定义）对任意 z ∈ C，我们定义\n\u0013n\nz\n\u0012\nez := n→∞\nlim 1 + .\nn\n可以证明对任意 z ∈ C，这个极限存在且有限。我们下面证明欧拉公式：\neiθ = cos θ + i sin θ, ∀θ ∈ R.\n证明. 固定 θ ∈ R，记\niθ\nwn = 1 + .\nn\n将 wn 写成极坐标形式：\ns\nθ2 \u0010 \u0011 θ\nwn = 1+ cos φn + i sin φ n , φn = arctan .\nn2 n\n于是 !n/2\nθ2 \u0010 \u0011\nwnn = 1+ 2 cos(nφn ) + i sin(nφn ) .\nn\n• （模长极限）\n!n/2  !n2 /θ2 θ2 /(2n)\nθ2 θ2\nlim 1+ 2 = n→∞\nlim  1 + 2  = e0 = 1.\nn→∞ n n\nθ θ\n• （幅角极限）当 n → ∞ 时，arctan ∼ ，故\nn n\n!\nθ\nlim nφn = n→∞\nlim n arctan = θ.\nn→∞ n\n由 cos, sin 的连续性得\ncos(nφn ) → cos θ, sin(nφn ) → sin θ.\n• （合并结果）把模与幅角代回极限：\neiθ = lim wnn = 1 · (cos θ + i sin θ) = cos θ + i sin θ.\nn→∞"
   },
   {
    "n": 19,
    "head": [
     "2.3 复数的表示方法",
     "Remarque 2.18",
     "Remarque 2.19",
     "Exemple 2.20"
    ],
    "text": "2 复数 19\n2.3 复数的表示方法\n利用模和辐角，我们可以得到复数更强大的表示形式。\nRemarque 2.18\n设复数 z 对应复平面上的点，模长 r ≥ 0，辐角 θ ∈ R。\n• (代数形式) z = x + iy (x, y ∈ R)\n• (几何形式) z = (x, y) 复平面上的向量\n√ 2\n• (三角形式) z = r(cos θ + i sin θ), r = |z| = x + y 2 , tan θ = y/x\n• (指数形式) z = reiθ\n相互转换   √\nx = r cos θ,  r = x2 + y 2 ,\n\ny = r sin θ; \nθ = arg z.\n运算优势\n• 加减法：用代数形式最简。\n• 乘除法、乘方、开方：用指数形式最简。\nRemarque 2.19\n注意到 r1 eiθ1 = r2 eiθ2 ⇐⇒ r1 = r2 , θ1 − θ2 ∈ 2πZ.\nExemple 2.20\n将 z = 1 + i 化为三角形式和指数形式。\n证明. 我们有\n√ √\nr = |1 + i| = 12 + 12 = 2\nπ\nθ = arg(1 + i) = arctan(1) = ,\n4\n则\n√ \u0012 π π\n\u0013\n三角形式：z = 2 cos + i sin ,\n4 4\n√\n指数形式：z = 2eiπ/4 ."
   },
   {
    "n": 20,
    "head": [
     "Proposition 2.21: 指数形式下的运算"
    ],
    "text": "2 复数 20\nProposition 2.21: 指数形式下的运算\n设 z = reiθ , z1 = r1 eiθ1 , z2 = r2 eiθ2 ∈ C。\n(i) 共轭： z̄ = re−iθ\n(ii) 乘法： z1 z2 = (r1 r2 )ei(θ1 +θ2 ) （模相乘，辐角相加）\nz1 r1\n(iii) 除法： = ei(θ1 −θ2 ) （模相除，辐角相减）\nz2 r2\n(iv) 棣莫弗（De Moivre）公式： z n = rn (cos nθ + i sin nθ)\n(v) 开方： z 1/n = r1/n ei(θ+2kπ)/n , k = 0, 1, . . . , n − 1 （一个复数的 n 次方根有 n 个\n不同的值）\n证明. (i) （共轭）我们有\nz̄ = reiθ = reiθ = r(cos θ − i sin θ) = re−iθ .\n(ii) （乘法）我们有\nz1 z2 = r1 eiθ1 r2 eiθ2 = (r1 r2 )ei(θ1 +θ2 ) .\n(iii) （除法）我们有\nz1 r1 eiθ1 r1 i(θ1 −θ2 )\n= iθ\n= e , r2 ̸= 0.\nz2 r2 e 2 r2\n(iv) （ De Moivre 公式）对 n ∈ Z，\nz n = (reiθ )n = rn einθ .\n当 r = 1，我们有 (eiθ )n = einθ ，即\n(cos θ + i sin θ)n = cos nθ + i sin nθ.\n(v) （开方）对正整数 n，解 wn = z。设 w = ρeiϕ ，则 ρn einϕ = reiθ 。由此可知\nρ = r1/n , nϕ = θ + 2kπ, k = 0, 1, . . . , n − 1.\n故\n√ θ + 2kπ\n\u0012 \u0013\nz = r exp i\nn 1/n\n, k = 0, 1, . . . , n − 1.\nn\n共 n 个根，模均为 r1/n ，辐角等差 2π/n。"
   },
   {
    "n": 21,
    "head": [
     "Remarque 2.22",
     "Exercise 2.23",
     "Exemple 2.24",
     "2.4 复数的应用",
     "Exemple 2.25"
    ],
    "text": "2 复数 21\nRemarque 2.22\n注意 z 1/n 表示 xn = z 的解。\nExercise 2.23\n设 z1 , z2 ∈ C，证明：\nez1 +z2 = ez1 · ez2 .\nExemple 2.24\n√\n将 z = (−3 + 3i)19 化为三角形式和指数形式。\n证明. 我们有\n√\n√ √ 3 1 √\n!\nπ\n(−3 + 3i) = 2 3 · − + i = 2 3e− 6 i .\n2 2\n则\n\u0010 √ π\n\u001119 √ 19π √ 5π\n指数形式：z = 2 3e− 6 i = (2 3)19 · e− 6 i = (2 3)19 · e 6 i ,\n√ 5π 5π\n\u0012 \u0013\n三角形式：z = (2 3)19 · cos + i sin .\n6 6\n2.4 复数的应用\n利用欧拉公式，我们可以解决大部分三角函数的算术问题。由欧拉公式，我们有\neiθ + e−iθ\ncos(θ) = Re(eiθ ) = ,\n2\neiθ − e−iθ\nsin(θ) = Im(eiθ ) = .\n2i\nExemple 2.25\n令 θ ∈ R \\ 2πZ， n ∈ N≥1 。求：\nn\ncos(kθ)，\nP\n(1)\nk=0\nn\nsin(kθ)。\nP\n(2)\nk=0"
   },
   {
    "n": 22,
    "head": [
     "Remarque 2.26",
     "Exemple 2.27: n 次单位根"
    ],
    "text": "2 复数 22\n证明. 我们只求第一个式子。我们有\nn n\ncos(kθ) = Re(eikθ )\nX X\nk=0 k=0\nn\n!\n=Re ikθ\nX\ne\nk=0\n1 − ei(n+1)θ\n!\n=Re )\n1 − eiθ\n(1 − e−iθ )(1 − ei(n+1)θ )\n!\n=Re\n(1 − e−iθ )(1 − eiθ )\n1 − e−iθ + einθ − ei(n+1)θ\n!\n=Re\n2 − 2 cos θ\n1 − cos θ + cos nθ − cos(n + 1)θ\n=\n2 − 2 cos θ\nRemarque 2.26\n对于复数域上的等比数列 a, aq, aq 2 , . . . (q ̸= 1)，我们也有求和公式\nn\na(1 − q n+1 )\naq k =\nX\n.\nk=0 1−q\n我们将在数列的部分证明。\n用复数，我们可以计算特殊方程的解。\nExemple 2.27: n 次单位根\n方程 z n = 1 的解称为 n 次单位根：\n2πk 2πk\n! !\nzk = e2πik/n = cos + i sin , k = 0, 1, . . . , n − 1.\nn n\n（见 Proposition 2.21）在复平面上，它们位于单位圆上，并将圆 n 等分。\nIm\nω1 n=5\nω2\nω0 Re\nω3\nω4"
   },
   {
    "n": 23,
    "head": [
     "Remarque 2.28",
     "Exercise 2.29",
     "Exemple 2.30",
     "Exercise 2.31"
    ],
    "text": "2 复数 23\nRemarque 2.28\n代数基本定理说 n 次方程有 n个复数根，但一般的n次方程的解并不能用方程的系数\n利用四则运算和开方得到（Abel, Galois）。\nExercise 2.29\n设 ω1 , . . . , ωn 为 n 次单位根，证明\nω1 + · · · + ωn = 0.\nExemple 2.30\n求解方程 z 3 − 3z 2 + 3z − 28 = 0。\n证明. 注意到原方程可转化为\nz−1\n\u0012 \u00133\n= 1.\n3\n则 z−1\n3\n为 3 次单位根：\nz−1\n= e2πik/3 , k = 0, 1, 2,\n3\n即\nz = 1 + 3, 1 + 3e2πi/3 , 1 + e4πi/3 .\n从而可知 √ √\n1 3 3 1 3 3\nz1 = 4, z2 = + i, z3 = − i\n2 3 2 3\n为方程的三个根。\nExercise 2.31\n求解方程 z 6 + (3z − 1)6 = 0。"
   }
  ]
 },
 {
  "file": "4.+sequences.pdf",
  "sha256": "884f51bef9997a0a58dbdd97aca6dc4541285b5acb78c1903e8789f3030d8128",
  "pages": [
   {
    "n": 1,
    "head": [
     "1.1 第一数学归纳法（最常用）",
     "Théorème 1.1: 第一数学归纳法",
     "Exemple 1.2"
    ],
    "text": "1 数学归纳法 1\n1 数学归纳法\n目标:\n• 数学归纳法在证明中的应用。\n• 数学归纳法在构造问题中的应用。\n1.1 第一数学归纳法（最常用）\n数学归纳法（Principe de récurrence）是证明与整数 n 有关命题 P (n) 的常用方法，其\n本质为“递推”：\n初始 → 归纳 → 全体成立。\nThéorème 1.1: 第一数学归纳法\n设命题 P (n) 对每个整数 n ∈ N≥n0 都有定义。若\n(1) 初始： 当 n = n0 时， P (n0 ) 成立；\n(2) 归纳： 假设 P (k) 成立（归纳假设），可推出 P (k + 1) 成立，\n则 P (n) 对所有 n ∈ N≥n0 成立。\n证明. 反证法。若存在 n ≥ n0 使得 P (n) 不成立，则取最小反例 m。由 (2) 知 m > n0 ，故\nm − 1 ≥ n0 且 P (m − 1) 成立。由 (2) 得 P (m) 成立，矛盾。\nExemple 1.2\n证明：对任意正整数 n，有\nn(n + 1)\n1 + 2 + ··· + n = .\n2\n证明. 对任意 n ∈ N≥1 ，记命题\nn(n + 1)\nP (n) : 1 + 2 + · · · + n =\n.\n2\n• 初始： n = 1 时，左边= 1，右边= 1·2\n2\n= 1，成立。\n• 归纳： 假设当 n = k ∈ N≥1 时， P (k) 成立，即 1 + · · · + k = k(k+1)\n2\n。我们有\nk(k + 1) (k + 1)(k + 2)\n1 + · · · + k + (k + 1) = + (k + 1) = ,\n2 2\n即 P (k + 1) 成立。\n由（第一）数学归纳法，P (n) 对所有 n ≥ 1 成立。"
   },
   {
    "n": 2,
    "head": [
     "1.2 第二数学归纳法（强归纳）",
     "Théorème 1.3: 第二数学归纳法",
     "Exemple 1.4: 算术基本定理",
     "Remarque 1.5"
    ],
    "text": "1 数学归纳法 2\n1.2 第二数学归纳法（强归纳）\n类似于第一数学归纳法，我们可以证明下列的第二数学归纳法。\nThéorème 1.3: 第二数学归纳法\n设命题 P (n) 对每个整数 n ≥ n0 都有定义。若\n(1) 初始： 当 n = n0 时，P (n0 ) 成立；\n(2) 归纳： 假设对所有 n0 ≤ j ≤ k 已有 P (j) 成立，可推出 P (k + 1) 成立，\n则 P (n) 对所有 n ≥ n0 成立。\n回忆：一个大于 1 的正整数 n ∈ N≥2 被称为 素数 当且仅当它仅能被 1 和自身整除。\n否则称 n 为 合数。\nExemple 1.4: 算术基本定理\n每个大于 1 的整数 n 都可表示为若干个素数的乘积。\n证明. 对任意 n ∈ N, 设\nP (n) : 整数 n 可写成素数乘积。\n对 n ≥ 2 作第二数学归纳法证明 P (n)。\n• 初始： n = 2 时， 2 本身是素数，乘积仅含一项，P (2) 成立。\n• 归纳：假设对 n = k ≥ 2，所有 2 ≤ m ≤ k 的 m 都已满足 P (m)。考察 n = k + 1：\n– 若 k + 1 为素数，则它自身即为所求。\n– 若 k + 1 为合数，则存在分解 k + 1 = a b，其中 2 ≤ a, b ≤ k。由归纳假设，a, b\n分别可写成素数乘积：\na = p1 · · · pr , b = q1 · · · qs ,\n于是 k + 1 = p1 · · · pr q1 · · · qs ，也是素数乘积。\n无论哪种情况，P (k + 1) 都成立。\n根据（第二）数学归纳法，任意大于 1 的整数均可分解为素数乘积。\nRemarque 1.5\n使用数学归纳法的步骤：\n• 明确命题： 写出 P (n) 并指出起始值 n0 。"
   },
   {
    "n": 3,
    "head": [
     "1.3 数学归纳法在构造性问题中的应用",
     "Remarque 1.6",
     "Exemple 1.7"
    ],
    "text": "1 数学归纳法 3\n• 初始： 验证 n = n0 时， P (n0 ) 成立（必要时多验几项）。\n• 归纳： 设 P (k) 成立（强归纳则设 P (j) 对 j ≤ k 成立）。由假设推出 P (k + 1)。\n• 结论： 据数学归纳法，P (n) 对所有 n ≥ n0 成立。\n1.3 数学归纳法在构造性问题中的应用\n数学归纳法不仅是证明工具，更是强大的构造性方法。\nRemarque 1.6\n设要构造的对象序列为 A1 , A2 , . . . , An ，满足性质 P 。\n(i) 初始: 显式构造 A1 ，验证 P (A1 ) 成立；\n(ii) 归纳: 假设已构造 Ak 满足 P (Ak )，给出算法构造 Ak+1 并证明 P (Ak+1 ) 成立。\nExemple 1.7\n构造一个无穷正整数数列 x0 , x1 , x2 , . . .，使得：\n(i) 数列严格递增, 即对任意 n ∈ N, xn < xn+1 ；\n(ii) 对于任意不同的 i, j，xj ̸= 2xi ；\n(iii) 对于任意不同的 i, j，xi + xj 不在数列中。\n证明. 我们对 n 进行数学归纳法构造 xn ，方法如下：\n• 初始: n = 0 时，令 x0 = 3。\n• 归纳: 假设当 n = k ≥ 1 时，已构造 x0 , . . . , xk 满足条件 (i), (ii), (iii)，下面构造 xk+1 。\n按自然数顺序依次检查每个候选数 t（从 xk + 1 开始），看 t 是否可以加入数列：\n(i) 若存在 xi , i ∈ J0, kK 使得 t = 2xi 或 t = xa + xb （其中 0 ≤ a < b ≤ k），则跳过 t，\n考虑下一个自然数 t + 1，仍设为 t，重新检查。\n(ii) 否则，将 t 加入数列，即令 xk+1 = t。\n由于禁止集是有限的，而大于 xk 的正整数有无穷多，因此总存在满足所有条件的 t。\n则数列 x0 , . . . , xk+1 满足条件 (i), (ii), (iii)。\n由数学归纳法，我们构造出了满足条件的数列 x0 , x1 , . . . , xn , . . . 。"
   },
   {
    "n": 4,
    "head": [
     "Remarque 1.8",
     "Exemple 1.9"
    ],
    "text": "1 数学归纳法 4\nRemarque 1.8\n• x0 = 3\n• x1 : t = 4, 不是 2 × 3, 加入 x1 = 4\n• x2 : t = 5 : 不是 2 × 3, 2 × 4, 不是 3 + 4, 加入 x2 = 5\n• x3 :\n– t = 6 : 6 = 2 × 3 跳过\n– t = 7 : 7 = 3 + 4 跳过\n– t = 8 : 8 = 2 × 4 跳过\n– t = 9 : 9 = 4 + 5 跳过\n– t = 10 : 10 = 2 × 5 跳过\n– t = 11 : 检查通过，加入 x3 = 11\n• ...\n得到数列的前几项为：3, 4, 5, 9, . . .\nExemple 1.9\n构造 {1, 2, . . . , 3n } 的子集，大小为 2n 且任意三项组成的数列都不是等差数列。\n证明. 我们对 n 进行数学归纳法构造集合 Sn ⊂ {1, 2, . . . , 3n } 满足上述条件。\n• 初步: n = 1，取 S1 = {1, 2} ⊂ {1, 2, 3}\n• 归纳: 假设 n = k 时，我们已经有 Sk ⊂ {1, . . . , 3k } 满足条件，下面我们构造 Sk+1 。设\nA = Sk , B = {2 · 3k + x | x ∈ Sk }.\n令\nSk+1 = A ∪ B ⊂ {1, . . . , 3k+1 }.\n下面我们通过分类讨论证明 Sk+1 满足条件。注意：\n– A ⊂ [1, 3k ]\n– B ⊂ [2 · 3k + 1, 2 · 3k + 3k ] = [2 · 3k + 1, 3k+1 ]\n– A 与 B 不相交，且 B 是 A 平移 2 · 3k 得到的"
   },
   {
    "n": 5,
    "head": [],
    "text": "1 数学归纳法 5\n假设 Sk+1 中有三项等差数列 p, q, r（即 p + r = 2q），且 p < q < r。\n（根据 p, q, r 在\nA, B 中的情况讨论，总共有 8 种情况，但一部分情况类似）\n– （情况 1： p, q, r ∈ A ） 由归纳假设，Sk = A 无三项等差数列，矛盾。\n– （情况 2：p, q, r ∈ B ）设 p = 2 · 3k + a，q = 2 · 3k + b，r = 2 · 3k + c，其中\na, b, c ∈ A。\n由等差数列条件：\n(2 · 3k + a) + (2 · 3k + c) = 2(2 · 3k + b)\n4 · 3k + a + c = 4 · 3k + 2b\na + c = 2b\n于是 a, b, c ∈ A 构成等差数列，与归纳假设矛盾。\n– （情况 3：p, q ∈ A, r ∈ B）\n由 p + r = 2q 得：\nr = 2q − p\n因为 p, q ≤ 3k ，所以：\nr ≤ 2 · 3k − 1\n但 r ∈ B 意味着 r ≥ 2 · 3k + 1，矛盾。\n– （情况 4：p ∈ A, q, r ∈ B）\n设 q = 2 · 3k + b，r = 2 · 3k + c，其中 b, c ∈ A。\n由等差数列条件：\np + (2 · 3k + c) = 2(2 · 3k + b)\np + 2 · 3k + c = 4 · 3k + 2b\np + c = 2 · 3k + 2b\n左边 p + c ≤ 3k + 3k = 2 · 3k ，右边 2 · 3k + 2b ≥ 2 · 3k + 2，矛盾。\n– （其他情况）其余分布如 (p ∈ B, q ∈ A, r ∈ A) 或 (p ∈ B, q ∈ A, r ∈ B) 等，都会\n导致顺序矛盾（如 p ∈ B 则 p > 3n ，但 q ∈ A 则 q ≤ 3n ，与 p < q 矛盾）。\n所有可能的情况均导致矛盾，则 Sk+1 也无三项等差数列。同时易验证：\n|Sk+1 | = 2|Sk | = 2k+1 , Sk+1 ⊂ J1, 3k+1 K.\n由数学归纳法，对任意 n ∈ N≥1 ，我们构造了 {1, 2, · · · , 3n } 的子集 Sn 使得 |Sn | = 2n 且任\n意当中的三项都不能组成等差数列。"
   },
   {
    "n": 6,
    "head": [
     "Mathshell 1.10: （选读：超限归纳法）"
    ],
    "text": "2 数列 6\nMathshell 1.10: （选读：超限归纳法）\n一个集合X上的良序关系 ≤ 是一个二元关系满足下列条件：\n(i) （偏序关系）≤ 满足自反性、反对称性、传递性；\n(ii) 任意两个元素都能比较：即对任意 x, y ∈ X，我们有 x ≤ y 或 y ≤ x；\n(iii) 任意的 X 中的子集 S都有最小元素：存在 x0 ∈ S 使得对任意 x ∈ S, 我们有\nx0 ≤ x。\n如果 x ≤ y 且 x ̸= y, 我们记 x < y。\n特别地 (N, ≤) 是一个良序集。所有集合的基数也构成一个良序集。数学归纳法可以\n推广到更一般的良序集 (X, ≤)。\n设 (X, ≤) 是良序集，P (x) 是关于 x ∈ X 的命题。如果满足：\n(i) 初始: 对于 X 的最小元 x0 ，P (x0 ) 成立\n(ii) 归纳: 对于任意 y ∈ X，如果 ∀x < y, P (x) 成立，则 P (y) 成立\n那么 ∀x ∈ X, P (x) 成立。\n例如我们用超限归纳法证明下列结论：存在一个 R2 中的子集 K 使得任意 R2 中的直\n线都与 K 相交恰好 2 次。\n2 数列\n目标:\n• 数列的定义以及性质（有界性、单调性）的证明。\n• 常见（等差、等比、等差-等比、二阶线性递推）数列的通项公式和求和公式。\n• 将数学归纳法应用在数列的相关证明上。"
   },
   {
    "n": 7,
    "head": [
     "2.1 定义",
     "Définition 2.1: 数列",
     "Remarque 2.2",
     "Remarque 2.3",
     "Remarque 2.4"
    ],
    "text": "2 数列 7\n2.1 定义\nDéfinition 2.1: 数列\n一个（实）数列是从某个整数区间到实数集（或其他集合）的函数，记作\nu : I → R, n 7→ un ,\n其中 I 通常为\n• 有限情形：I = {0, 1, 2, . . . , N }，称为有限数列；\n• 无限情形：I = N = {0, 1, 2, . . . }，称为无限数列。\n数列可写成\n(un )n∈I = u0 , u1 , u2 , . . .\n我们称\n• u0 是数列 (un )n∈I 的首项。\n• un 是数列 (un )n∈I 的第 n 项。\nRemarque 2.2\n函数 un 的一个显示表达式称为 (un )n∈N 的通项公式。\nRemarque 2.3\n一般地，数列从指标 0 开始；但也可能从某个指标 N0 ∈ N 起才有定义，此时记作\n(un )n≥N0 。\nRemarque 2.4\n类似地，一个复数列是从某个整数区间到复数集的函数，记作\nu : I → C, n 7→ un .\n在这一章中，我们主要讨论实数列，但要注意，这一章的结论对复数列也都成立。"
   },
   {
    "n": 8,
    "head": [
     "Exemple 2.5",
     "Définition 2.6: 数列的运算",
     "Définition 2.7: 有界数列"
    ],
    "text": "2 数列 8\nExemple 2.5\n• 有限数列：un = 2n，n = 0, 1, 2, 3, 4，即\n0 , 2, 4, 6, 8.\n|{z}\nu0\n• 无限数列：un = 2n，n ∈ N，即\n0 , 2, 4, 6, 8, . . .\n|{z}\nu0\n其中第 n 项为 un = 2n。\nDéfinition 2.6: 数列的运算\n给定两个（实）数列 u = (un )n∈N 与 v = (vn )n∈N ，\n• 和 u + v 指数列 (un + vn )n∈N ；\n• 积 u · v 指数列 (un · vn )n∈N ；\nu un\n\u0012 \u0013\n• 若对所有 n ∈ N 有 vn ̸= 0，则商 指数列 。\nv vn n∈N\nDéfinition 2.7: 有界数列\n设 (un )n∈N 为一个数列。\n• 如果\n∃M ∈ R, ∀n ∈ N, un ≤ M,\n则称数列 (un )n∈N 有上界，并称这样的 M 是它的一个上界。\n• 如果\n∃m ∈ R, ∀n ∈ N, m ≤ un ,\n则称数列 (un )n∈N 有下界，并称这样的 m 是它的一个下界。\n• 如果它同时有上界且有下界，即\n∃m ∈ R, ∃M ∈ R, ∀n ∈ N, m ≤ un ≤ M,\n则称数列 (un )n∈N 有界。"
   },
   {
    "n": 9,
    "head": [
     "Proposition 2.8: 用绝对值刻画有界性",
     "Exemple 2.9",
     "Proposition 2.10"
    ],
    "text": "2 数列 9\nProposition 2.8: 用绝对值刻画有界性\n对数列 (un )n∈N ，下列命题等价：\n(i) 数列 (un )n∈N 有界；\n(ii) 数列 (|un |)n∈N 有上界。\n证明. (i) =⇒ (ii) 设 (un )n∈N 有界，取 m, M 使 ∀n, m ≤ un ≤ M ，则\n|un | ≤ max(|m|, |M |),\n故 (|un |)n∈N 有上界。\n(ii) =⇒ (i) 设 ∃M > 0, ∀n, |un | ≤ M ，则\n−M ≤ un ≤ M,\n于是 (un ) 既有下界又有上界，从而有界。\nExemple 2.9\n考虑数列\n2 + cos n\nun = , n ∈ N.\nn+1\n则 (un )n∈N 是有界数列。\n证明. 对任意 n ∈ N 有\n| cos n| ≤ 1,\n则\n|2 + cos n| ≤ 2 + | cos n| ≤ 3.\n而分母 n + 1 ≥ 1，故\n|2 + cos n| 3\n|un | = ≤ ≤ 3.\nn+1 n+1\n因此取 M = 3 即得\n|un | ≤ 3, ∀n ∈ N.\n因此 (|un |)n∈N 有上界。由 Proposition 2.8，(un )n∈N 是有界数列。\nProposition 2.10\n对数列 (un )n∈N ，下列命题等价：\n(i) (un )n∈N 有界；"
   },
   {
    "n": 10,
    "head": [
     "Exemple 2.11",
     "n 1",
     "n 3",
     "Définition 2.12: 单调数列",
     "Proposition 2.13: 递增数列的等价刻画"
    ],
    "text": "2 数列 10\n(ii) (un )n∈N 从某个指标起有界。\n证明. (i) =⇒ (ii) 取起始指标为 0 即可得到结论。\n(ii) =⇒ (i) 设对任意 n ≥ n0 ， |un | ≤ M 。令\n\u0010 \u0011\nM ′ = max M, |u0 |, |u1 |, . . . , |un0 −1 | ,\n则 ∀n ∈ N, |un | ≤ M ′ ，故 (un )n∈N 有界。\nExemple 2.11\nn + (−1)n · 2n\n设 un = ，判断 (un )n∈N 是否有界。\n2n\n证明. 当 n ≥ 1 时，我们有\nn+1 n 1−n\n− = ≤ 0.\n2n+1 2n 2n+1\nn 1\n（当 n ≥ 1 时，( 2nn )n∈N≥1 单调递减）因此，当 n ≥ 1 时， ≤ ，所以当 n ≥ 1 时，\n2n 2\nn + (−1) · 2\nn n\nn 3\n|un | ≤ ≤ n +1≤ .\n2n 2 2\n由 Proposition 2.10 可得 (un )n∈N 有界。\nDéfinition 2.12: 单调数列\n称数列 (un )n∈N\n• 单调递增，若 ∀p, q ∈ N, p ≤ q =⇒ up ≤ uq ；\n• 单调递减，若 ∀p, q ∈ N, p ≤ q =⇒ up ≥ uq ；\n• 单调，若它递增或递减；\n• 严格递增，若 ∀p, q ∈ N, p < q =⇒ up < uq ；\n• 严格递减，若 ∀p, q ∈ N, p < q =⇒ up > uq ；\n• 严格单调，若它严格递增或严格递减。\nProposition 2.13: 递增数列的等价刻画\n对实数列 (un )n∈N ，下列命题等价：\n(i) (un )n∈N 递增；"
   },
   {
    "n": 11,
    "head": [
     "Remarque 2.14",
     "Exemple 2.15"
    ],
    "text": "2 数列 11\n(ii) ∀n ∈ N, un ≤ un+1 。\n证明. (i) =⇒ (ii) 假设数列 (un )n∈N 是递增的。设 n ∈ N。由于 n ≤ n + 1，我们得到\nun ≤ un+1 。由于这里的下标 n 是任意的，我们可以得出结论：\n∀n ∈ N, un ≤ un+1 .\n(ii) =⇒ (i) 在假设 (ii) 成立的前提下，我们通过关于 q ∈ N 的数学归纳法证明以下\n命题：\nP (q) : ∀p ∈ J0, qK, up ≤ uq .\n• 初始：当 q = 0 时，由于 u0 ≤ u0 ，命题 P (0) 成立。\n• 归纳：假设当 q = k 时，命题 P (k) 成立，即：\n∀p ∈ J0, kK, up ≤ uk .\n根据假设 ((ii))，我们知道 uk ≤ uk+1 。因此，对于所有 p ∈ J0, kK，有：\nup ≤ uk ≤ uk+1 .\n于是，我们得到：\n∀p ∈ J0, k + 1K, up ≤ uk+1 .\n这表明 P (k + 1) 成立。根据数学归纳法原理，我们可以得出结论。\nRemarque 2.14\n同理，\n• (un )n∈N 单调递减 ⇐⇒ ∀n ∈ N, un ≥ un+1 ；\n• (un )n∈N 严格递增 ⇐⇒ ∀n ∈ N, un < un+1 ；\n• (un )n∈N 严格递减 ⇐⇒ ∀n ∈ N, un > un+1 。\nExemple 2.15\n设数列\nn!\nun = , n ≥ 1.\nnn\n则 (un )n∈N 严格递减。"
   },
   {
    "n": 12,
    "head": [
     "Exercice 2.16",
     "Exemple 2.17"
    ],
    "text": "2 数列 12\n证明. 考虑相邻两项比值：对任意 n ∈ N, 我们有\n(n + 1)! nn 1\n\u0013−n\nun+1 nn\n\u0012\n= · = = 1 + .\nun (n + 1)n+1 n! (n + 1)n n\n注意到\n1\n\u0012 \u0013n\n∀n ≥ 1, 1+ > 1,\nn\n于是\nun+1 1 −n\n\u0012 \u0013\n= 1+ < 1.\nun n\n因此 un+1 < un 。由上述注记可知数列严格递减。\nExercice 2.16\n求下列数列的上下界以及单调性（证明）:\n(1) ∀n ∈ N, un := (−1)n ；\n(2) u0 = 1, ∀n ∈ N≥1 , un = sin un−1 ；\n(3) ∀n ∈ N≥1 , un = n! = n · (n − 1) · · · 2 · 1。\nExemple 2.17\n设 u0 > 0，且对 n ∈ N 有 un+1 = 1 + unu+1\nn\n。证明 (un )n∈N 单调有界。\n证明. 首先，我们证明对任意 n ∈ N, un > 0。对任意 n ∈ N，令\nQ(n) : un > 0.\n我们用数学归纳法证明 Q(n) 成立。\n• 初始：n = 0 时，我们有 u0 > 0，则 Q(0) 成立。\n• 归纳：假设 n = k ≥ 1 时， Q(k) 成立，即 uk > 0。下证 Q(k + 1) 成立。我们有\nuk\nuk+1 =1 + > 1 > 0.\nuk + 1\n因此 Q(k + 1) 成立。\n由数学归纳法，对任意 n ∈ N, un > 0。由此可知对 n ∈ N≥1 ，1 ≤ un ≤ 2，则 (un )n∈N 有\n界。\n下面证明 (un )n∈N 单调。首先假设 u0 ≤ u1 。对任意 n ∈ N，令\nP (n) : un ≤ un+1 .\n我们用数学归纳法证明 P (n) 成立。"
   },
   {
    "n": 13,
    "head": [
     "Exercice 2.18",
     "2.2 常见数列",
     "2.2.1 等差数列",
     "Définition 2.19: 等差数列",
     "Remarque 2.20",
     "Proposition 2.21: 通项公式"
    ],
    "text": "2 数列 13\n• 初始：n = 0 时，我们有 u0 ≤ u1 ，则 P (0) 成立。\n• 归纳：假设 n = k ≥ 1 时， P (k) 成立。下证 P (k + 1) 成立。我们有\n!\nuk uk−1\n\u0012 \u0013\nuk+1 − uk = 1 + − 1+\nuk + 1 uk−1 + 1\nuk − uk−1\n= .\n(uk + 1)(uk−1 + 1)\n因为 1 ≤ uk , uk−1 ≤ 2，由归纳假设，我们有 uk+1 − uk ≥ 0，即 P (k + 1) 成立。\n由数学归纳法，对任意 n ∈ N, un ≤ un+1 ，即 (un )n∈N 单调递增。\n同理，我们可以证明，当 u0 ≥ u1 时， (un )n∈N 单调递减。综上所述，(un )n∈N 单调。\nExercice 2.18\n√ √\n设 u0 = 2，且对 n ∈ N 有 un+1 = 3 + 2un 。证明 (un )n∈N 单调有界。\n2.2 常见数列\n2.2.1 等差数列\nDéfinition 2.19: 等差数列\n设 (un )n∈N 为数列。若存在 d ∈ R 使得\n∀n ∈ N, un+1 = un + d,\n则称 (un )n∈N 为等差数列，称 d 为公差。\nRemarque 2.20\n数列 (un )n∈N 是等差数列当且仅当\n∀n ∈ N, un+1 − un = un − un−1 .\nProposition 2.21: 通项公式\n设 (un )n∈N 为公差 d 的等差数列，则\n∀n ∈ N, un = u0 + nd.\n证明. 对任意 n ∈ N，设\nP (n) : un = u0 + nd."
   },
   {
    "n": 14,
    "head": [
     "Proposition 2.22: 连续项求和",
     "2.2.2 等比数列",
     "Définition 2.23: 等比数列"
    ],
    "text": "2 数列 14\n我们通过 n ∈ N 的数学归纳法证明 P (n)。\n• 初始： n = 0,\nu0 = u0 + 0 · d\n则 P (0) 成立。\n• 归纳：设对 n = k ∈ N≥0 ，P (k) 成立，即 uk = u0 + kd。由等差定义及归纳假设，\nuk+1 = uk + d = (u0 + kd) + d = u0 + (k + 1)d.\n则 P (k + 1) 成立。\n根据数学归纳法原理，P (n) 对所有 n ∈ N 成立。\nProposition 2.22: 连续项求和\n设 (un )n∈N 为等差数列，p ≤ q 为非负整数，则\nq\nup + uq\nuk = (q − p + 1).\nX\nk=p 2\n证明. 记项数 N = q − p + 1。将和式正序与倒序各写一次：\nS = up + up+1 + · · · + uq ,\nS = uq + uq−1 + · · · + up .\n两式对应项相加，利用等差性质 up + uq = up+1 + uq−1 = . . . 得\n2S = (up + uq ) + (up + uq ) + · · · + (up + uq ) = N (up + uq ).\n故\nup + uq up + uq\nS= ·N = (q − p + 1).\n2 2\n2.2.2 等比数列\nDéfinition 2.23: 等比数列\n设 (un )n∈N 为数列。若存在 q ∈ R 使得\n∀n ∈ N, un+1 = qun ,\n则称 (un )n∈N 为等比数列，称 q 为公比。"
   },
   {
    "n": 15,
    "head": [
     "Proposition 2.24: 通项公式",
     "Proposition 2.25: 连续项求和"
    ],
    "text": "2 数列 15\nProposition 2.24: 通项公式\n设 (un ) 为公比 q 的等比数列，则\n∀n ∈ N, un = u0 q n .\n证明. 对任意 n ∈ N，设\nP (n) : un = u0 q n .\n我们通过 n ∈ N 的数学归纳法证明 P (n)。\n• 初始： n = 0,\nu0 = u0 q 0 = u0 · 1 = u0\n则 P (0) 成立。\n• 归纳：设对 n = k ∈ N≥0 ，P (k) 成立，即 uk = u0 q k 。由等差定义及归纳假设，\nuk+1 = quk = q(u0 q k ) = u0 q k+1 .\n则 P (k + 1) 成立。\n根据数学归纳法原理，P (n) 对所有 n ∈ N 成立。\nProposition 2.25: 连续项求和\n设 (un ) 为公比 q 的等比数列，m ≤ n 为非负整数，则\nn\n• 若 q = 1， uk = um · (n − m + 1)；\nX\nk=m\nn\num − un+1 um (1 − q n−m+1 )\n• 若 q ̸= 1， uk = =\nX\n。\nk=m 1−q 1−q\n证明. 由 Proposition 2.24，对任意 k ≥ m, 我们有 uk = um q k−m 成立。\n• （情形 1：q = 1）此时 uk = um 为常数，项数 n − m + 1，故\nn\nuk = um · (n − m + 1).\nX\nk=m\n• （情形 2：q ̸= 1）写出和式并提取公因子：\nn n n−m\nS= uk = um q k−m = um qj , (j = k − m).\nX X X\nk=m k=m j=0"
   },
   {
    "n": 16,
    "head": [
     "2.2.3 等差—等比数列（算术几何数列）",
     "Définition 2.26: 等差—等比数列",
     "Proposition 2.27: 通项公式"
    ],
    "text": "2 数列 16\nn n n+1\nqS = quk = uk+1 =\nX X X\nuk .\nk=m k=m k=m+1\n则\nn+1 n\nqS − S = uk = un+1 − um = um q n−m+1 − um = um (q n−m+1 − 1).\nX X\nuk −\nk=m+1 k=m\n因为 q ̸= 1，所以\num − un−1 um (1 − q n−m+1 )\nS= = .\n1−q 1−q\n2.2.3 等差—等比数列（算术几何数列）\nDéfinition 2.26: 等差—等比数列\n设 (un )n∈N 为一个数列。若存在 q, d ∈ R 使得\n∀n ∈ N, un+1 = qun + d,\n则称其为等差-等比数列 （或算术几何数列）。\nProposition 2.27: 通项公式\n设 (un )n∈N 为一个数列。假设存在 q, d ∈ R 使得 q ̸= 1,\n∀n ∈ N, un+1 = qun + d.\n解不动点方程\nd\nα = qα + d, 即α = .\n1−q\n令 vn = un − α，则 (vn ) 为公比 q 的等比数列，从而\nun = α + (u0 − α)q n .\n证明. 我们有\nvn+1 = un+1 − α = (qun + d) − (qα + d) = q(un − α) = qvn .\n于是 (vn ) 为公比 q 的等比数列，通项\nvn = v0 q n = (u0 − α)q n ."
   },
   {
    "n": 17,
    "head": [
     "Proposition 2.28: 求和公式",
     "Exercice 2.29",
     "2.2.4 二阶线性递推数列",
     "Définition 2.30: k 阶线性递推数列"
    ],
    "text": "2 数列 17\n从而有\nun = α + vn = α + (u0 − α)q n .\nProposition 2.28: 求和公式\n设 (un )n∈N 为一个数列。假设存在 q, d ∈ R 使得 q ̸= 1,\n∀n ∈ N, un+1 = qun + d.\n则\nn\nu0 − α d\nuk = (1 − q n+1 ) + α(n + 1), 其中 α =\nX\n.\nk=0 1−q 1−q\n证明. 已知通项\nd\nuk = α + (u0 − α)q k , α= .\n1−q\n代入和式：\nn n h i\nuk = α + (u0 − α)q k\nX X\nk=0 k=0\nn\n= α(n + 1) + (u0 − α) qk\nX\nk=0\n1 − q n+1\n= α(n + 1) + (u0 − α) .\n1−q\n整理即得所求公式。\nExercice 2.29\n设数列 (un ) 满足 u0 = 2 且\n∀n ∈ N, un+1 = 2un + 5.\nn\n求通项 un 和 un 。\nP\nk=0\n2.2.4 二阶线性递推数列\nDéfinition 2.30: k 阶线性递推数列\n设 k ∈ N≥1 ，给定实数（或复数）系数 a0 , a1 , . . . , ak−1 且 a0 ̸= 0，函数 f : N → R，\n以及初始值 u0 , u1 , . . . , uk−1 。若数列 (un )n∈N 满足\n∀n ∈ N, un+k = ak−1 un+k−1 + ak−2 un+k−2 + · · · + a0 un + f (n),"
   },
   {
    "n": 18,
    "head": [
     "Remarque 2.31",
     "Définition 2.32: 特征方程",
     "Théorème 2.33: 二阶线性递推通项公式"
    ],
    "text": "2 数列 18\n则称 (un )n∈N 为 k 阶线性递推数列。\n• 若 f (n) ≡ 0，称 (un )n∈N 为 k 阶线性齐次递推数列；\n• 若 f (n) ̸≡ 0，称为 k 阶线性非齐次递推数列。\nRemarque 2.31\n等差-等比数列是一阶线性递推数列。\n我们主要讨论二阶线性（齐次）递推数列。\nDéfinition 2.32: 特征方程\n设 (un )n∈N 为二阶线性递推数列，即存在 a, b ∈ R 使得 b ̸= 0，\n∀n ∈ N, un+2 = aun+1 + bun .\n称方程\nx2 − ax − b = 0\n为其特征方程。\nThéorème 2.33: 二阶线性递推通项公式\n设二阶线性递推数列 (un )n∈N 的特征方程为 x2 − ax − b = 0，判别式为 ∆ = a2 + 4b。\n则下列的结论成立：\n(i) ∆ > 0：两相异实根 x1 , x2 ，则\n∃A, B ∈ R, ∀n ∈ N, un = Axn1 + Bxn2 ;\n(ii) ∆ = 0：重根 x0 ，则\n∃A, B ∈ R, ∀n ∈ N, un = (A + Bn)xn0 ;\n(iii) ∆ < 0：共轭复根，设 x0 = reiθ ，则\n\u0010 \u0011\n∃A, B ∈ R, ∀n ∈ N, un = rn A cos nθ + B sin nθ ."
   },
   {
    "n": 19,
    "head": [],
    "text": "2 数列 19\n证明. (i) ∆ > 0：因为 x2 − x1 ̸= 0，所以存在唯一的 A, B ∈ R 使得\n\nA + B = u 0 ,\n\n1 + Bx2 = u1 .\nAx\n\n对任意 n ∈ N，设\nP (n) : un = Axn1 + Bxn2 .\n我们将用第二数学归纳法证明 P (n)。\n• 初始： n = 0, 1，由 A, B 的选取，我们有\n\nu0 = A + B,\n\n1 = Ax1 + Bx2 .\nu\n\n则 P (0), P (1) 成立。\n• 归纳：假设 P (0), . . . , P (k) 成立，则\nuk+1 = auk + buk−1\n= a(Axk1 + Bxk2 ) + b(Axk−1\n1 + Bx2k−1 )\n= Axk−1\n1 (ax1 + b) + Bx2 (ax2 + b)\nk−1\n= Axk+1\n1 + Bxk+1\n2 ,\n其中用到 x2i = axi + b。故 P (k + 1) 成立。\n(ii) ∆ = 0：因为 a ̸= 0 且 ∆ = 0, 则 b ̸= 0。因此 x0 ̸= 0。那么存在唯一的 A, B ∈ R 使得\n\nA = u0 ,\n\n(A + B)x\n0 = u1 .\n\n对任意 n ∈ N，设\nP (n) : un = Axn1 + Bxn2 .\n类似地，我们可以用第二数学归纳法证明 P (n)（练习）。\n• 初始： n = 0, 1， \nu0 = A,\n\n1 = (A + B)x0 .\nu\n\n则 P (0), P (1) 成立。"
   },
   {
    "n": 20,
    "head": [
     "Remarque 2.34: （求和）"
    ],
    "text": "2 数列 20\n• 归纳：假设 P (0), . . . , P (k) 成立，则\nuk+1 = auk + buk−1\n\u0010 \u0011\n= a A + Bk xk0 + b(A + B(k − 1))xk−1\n0\n\u0014 \u0010 \u0011 \u0015\n= xk−1\n0 a A + Bk x0 + b(A + B(k − 1)) .\n利用韦达定理， a = 2x0 及 b = −x20 ，得\n\u0010 \u0011\na A + Bk x0 + b(A + B(k − 1))\n\u0010 \u0011\n=2x20 A + Bk − x20 (A + B(k − 1))\n\u0010 \u0011\n=x20 2A + 2Bk − A − Bk + B\n\u0010 \u0011\n=x20 A + B(k + 1) ,\n故 uk+1 = (A + B(k + 1))rk+1 ，P (k + 1) 成立。\n(iii) 设 x0 = reiθ ，则 x̄0 = re−iθ 。我们先考虑复系数形式\nun = Cxn0 + Dx̄n0 , C, D ∈ C.\n因为 x0 − x̄0 = 2ir sin θ ̸= 0，所以存在唯一 C, D ∈ C 使得\n\nC + D = u0 ,\n\n0 + Dx̄0 = u1 ,\nCx\n\n注意到 C = D, 令 2C = A − iB, 2D = A + iB，则\n\u0010 \u0011\nun = rn A cos nθ + B sin nθ .\n归纳步骤与 (i) 完全相同，利用 x20 = ax0 + b 即可。\nRemarque 2.34: （求和）\n保持上述定理的符号，对于二阶线性递推数列的三种情况，我们有两种计算 Sn :=\nn\nun ：\nP\nk=0\n• （法一）\n(i) ∆ > 0, un = Axn1 + Bxn2 ：(x1 , x2 ̸= 1)\n1 − xn+1 1 − xn+2\nSn = A 1\n+B 1\n.\n1 − x1 1 − x2"
   },
   {
    "n": 21,
    "head": [
     "Exemple 2.35"
    ],
    "text": "2 数列 21\n(ii) ∆ > 0, un = (A + Bn)xn0 ：(x0 ̸= 1) 注意到\n\u0010 \u0011\nn x0 1 − (n + 1)xn0 + nxn+1\n0\nkxk0 =\nX\n,\nk=0 (1 − x0 )2\n则 \u0010 \u0011\n1 − xn+1 x0 1 − (n + 1)xn0 + nxn+1\n0\nSn = A 0\n+B .\n1 − x0 (1 − x0 )2\n(iii) ∆ > 0, un = Axn1 + Bxn2 ：\n• （法二）利用递推公式和通项公式：（a + b ̸= 1）由递推公式可得\nSn+2 − x1 − x0 = aSn+1 + bSn − ax0\n则\n(a + b − 1)Sn = xn+2 + (1 − a)xn+1 − x1 + (a − 1)x0 .\nExemple 2.35\nn\n求下列二阶线性递推数列的通项公式（用实数表示）以及前 (n + 1) 项和 un ：\nP\nk=0\n(i) u0 = 1，u1 = 1，un+2 = 3un+1 − un ；\n(ii) u0 = 1，u1 = 1，un+2 = −un+1 − un ；\n(iii) u0 = 1，u1 = 1，un+2 = 2un+1 − un 。\n证明. (i) 二阶线性递推数列的特征方程为\nx2 − 3x + 1 = 0\n√ √\n解得 x1 = 3+2 5 , x2 = 3−2 5 。设通解为\n√ !n √ !n\n3+ 5 3− 5\nun = A +B .\n2 2\n令 n = 0, n = 1 可得 \nA + B = 1,\n\n\n\n√ √\n3+ 5 3− 5\n+B = 1.\n\nA\n\n\n2 2\n解得 √ √\n5− 5 5+ 5\nA= , B= .\n10 10"
   },
   {
    "n": 22,
    "head": [],
    "text": "2 数列 22\n故\n√ √ !n √ √ !n\n5− 5 3+ 5 5+ 5 3− 5\nun = + .\n10 2 10 2\n(ii) 二阶线性递推数列的特征方程为\nx2 + x + 1 = 0 ⇒ r = e±2πi/3 .\n解得 x1 = e2πi/3 , x2 = e−2πi/3 。设通解为\n2πn 2πn\nun = A cos + B sin .\n3 3\n令 n = 0, n = 1 可得 \nA = 1,\n\n\nA cos 2π + B sin 2π = 1.\n\n\n3 3\n√\n利用 cos 2π\n3\n= − 12 , sin 2π\n3\n= 23 得\n√\nB= 3.\n故\n2πn √ 2πn\nun = cos + 3 sin .\n3 3\n(iii) 二阶线性递推数列的特征方程为\nx2 − 2x + 1 = 0.\n解得 x1 = x2 = 1。设通解为\nun = (A + Bn) · 1n = A + Bn.\n令 n = 0, n = 1 可得 \nA = 1,\n\n\nA + B = 1\n\n\n从而 A = 1, B = 0。故\nun = 1 ."
   },
   {
    "n": 23,
    "head": [
     "Exercice 2.36"
    ],
    "text": "2 数列 23\nExercice 2.36\n(i) （斐波那契数列）设数列 (Fn )n∈N 满足 F0 = F1 = 1, Fn+2 = Fn+1 + Fn ，求通\n项。\n(ii) 设数列 (un )n∈N 满足 un+2 = −un+1 − un ，证明其为周期数列。\n(iii) 设数列 (vn )n∈N 满足 v0 = 1, v1 = 3, vn+2 = 4vn+1 − 4vn ，求通项。"
   }
  ]
 },
 {
  "file": "5.+sum+product+and+counting.pdf",
  "sha256": "ecbb47e9ac25774df168fd96f3dac80648d0c9ef3185a38e4cb49c5b90c801d3",
  "pages": [
   {
    "n": 1,
    "head": [
     "1.1 基本定义",
     "Définition 1.1",
     "Remarque 1.2",
     "Exemple 1.3",
     "Définition 1.4"
    ],
    "text": "1 求和、求积 1\n1 求和、求积\n目标:\n• 求和 、求积 的基本性质。\nP Q\n• 多重求和、三角求和的计算方法。\n1.1 基本定义\nDéfinition 1.1\n设 F = (ai )i∈I 是一族数学对象（数、向量、集合等）。则称集合 I 为这族对象的指标\n集，它的每个元素 i ∈ I 称为一个指标。\nRemarque 1.2\n• 指标集 I 可以是有限或无限、可数或不可数。\n• 指标本身仅起“下标”作用，不携带运算结构。\n• 同一对象可被多个指标重复指向（允许重名）。\nExemple 1.3\n有限和 I = {1, 2, . . . , n}, (ak )nk=1 .\n无限序列 I = N, (xn )n∈N .\n连续族 I = R, (ft )t∈R .\nDéfinition 1.4\n设 (ai )i∈I 为一族有限的实数且 I ̸= ∅，定义\n• ak 为族 (ak )k∈I 的和；\nX\nk∈I\n• ak 为族 (ak )k∈I 的积。\nY\nk∈I\n若 I = Jm, nK ⊂ Z，和与积可分别记为\nn\nak = ak = ak = am + am+1 + · · · + an ,\nX X X\nk=m m≤k≤n k∈Jm,nK"
   },
   {
    "n": 2,
    "head": [
     "Remarque 1.5",
     "Remarque 1.6",
     "Remarque 1.7",
     "Exemple 1.8"
    ],
    "text": "1 求和、求积 2\n与\nn\nak = ak = ak = am × am+1 × · · · × an .\nY Y Y\nk=m m≤k≤n k∈Jm,nK\nRemarque 1.5\n指标变量可任意改名：\nak =\nX X\naℓ .\nk∈I ℓ∈I\nRemarque 1.6\n• 空和定义为 0，空积定义为 1：\nak = 0, ak = 1.\nX Y\nk∈∅ k∈∅\n• 若 p = q + 1（即上界小于下界），则约定\nq q\nak = 0, ak = 1.\nX Y\nk=p k=p\nRemarque 1.7\nn n n n\n\u0012 n \u0013\u0012 n \u0013\n• (ai + bi ) = ai + bi , ai b i =\nP P P Q Q Q\nai bi\ni=m i=m i=m i=m i=m i=m\nn n n\n\u0012 n \u0013p\n• cai = c ai , api =\nP P Q Q\nai\ni=m i=m i=m i=m\n!\u0012\nn k n n k n\n\u0013\n• ai = ai + ai , ai =\nP P P Q Q Q\nai ai\ni=m i=m i=k+1 i=m i=m i=k\n上述结论对任意指标集 I 都成立。例如，若 I1 ∩ I2 = ∅, 则\nai = ai +\nX X X\nai .\ni∈I1 ∪I2 i∈I1 i∈I2\nExemple 1.8\n对任意正整数 n，有\nn\nn(n + 1)(2n + 1)\ni2 =\nX\n.\ni=1 6"
   },
   {
    "n": 3,
    "head": [
     "Exercice 1.9",
     "1.2 双重求和",
     "Remarque 1.10",
     "Exemple 1.11"
    ],
    "text": "1 求和、求积 3\n证明. 利用恒等式\n(i + 1)3 − i3 = 3i2 + 3i + 1.\n对 i = 1 到 n 求和：\nn \u0010 \u0011 n n n\n(i + 1)3 − i3 = 3 i2 + 3 i+ 1.\nX X X X\ni=1 i=1 i=1 i=1\n左边只剩首末两项：\nn(n + 1)\n(n + 1)3 − 1 = 3Sn + 3 + n,\n2\nn\n其中 Sn = i2 。解方程得\nP\ni=1\nn(n + 1)(2n + 1)\nSn = .\n6\nExercice 1.9\n证明：对任意正整数 n，有 !2\nn\nn(n + 1)\ni =\n3\nX\n.\ni=1 2\n1.2 双重求和\nRemarque 1.10\n对任意族 (ai,j )(i,j)∈I×J 有\nai,j = ai,j =\nX XX XX\nai,j .\n(i,j)∈I×J i∈I j∈J j∈J i∈I\n特别，若对任意 i, j ∈ I × J, ai,j = bi cj ，则\n! \nb i cj =\nX X X\nbi  cj  .\n(i,j)∈I×J i∈I j∈J\nExemple 1.11\n考虑族 (ai,j )(i,j)∈[[1,3]]×[[1,4]] ，其数值见下表，我们要计算\nS=\nX\nai,j .\n(i,j)∈[[1,3]]×[[1,4]]"
   },
   {
    "n": 4,
    "head": [
     "Exemple 1.12",
     "Exemple 1.13: 平方和公式的推广"
    ],
    "text": "1 求和、求积 4\nj\n1 2 3 4\ni\n1 -1 -2 1 4\n2 0 0 2 1\n3 -9 6 2 2\n由于实数加法可交换，求和顺序任意。两种自然做法：\n• 先按行求和，再把三行结果相加：\n3 \u0012X\n4 \u0013\nS= ai,j = 2 + 3 + 1 = 6.\nX\ni=1 j=1\n• 先按列求和，再把四列结果相加：\n4 \u0012X\n3 \u0013\nS= ai,j = −10 + 4 + 5 + 7 = 6.\nX\nj=1 i=1\nExemple 1.12\n对 n ∈ N∗ 计算\nS= i · 2j .\nX\n(i,j)∈[[1,n]]2\n我们有\nn \u0013\u0012X\nn\nn(n + 1) n+1\n\u0012X \u0013\nS= i 2\nj\n= (2 − 2) = n(n + 1)(2n − 1).\ni=1 j=1 2\nExemple 1.13: 平方和公式的推广\n对任意 n ∈ N，我们有\nJ1, nK2 = {(k, k) | k ∈ J1, nK} ∪ {(i, j) ∈ J1, nK2 | i < j} ∪ {(i, j) ∈ J1, nK2 | i > j}\n对任意实数族 (ak )k∈[[1,n]] 有\nn\n\u0012X \u00132 n n\n= ai aj = a2k + ai aj + ai aj = a2k + 2\nX X X X X X\nak ai aj .\nk=1 (i,j)∈[[1,n]]2 k=1 1≤i<j≤n 1≤j<i≤n k=1 1≤i<j≤n"
   },
   {
    "n": 5,
    "head": [
     "Exercice 1.14",
     "1.3 三角求和",
     "Remarque 1.15",
     "Exemple 1.16"
    ],
    "text": "1 求和、求积 5\nExercice 1.14\n计算：\nX\nij.\n(i,j)∈J1,nK2\n1.3 三角求和\n上面我们主要讨论了指标集为 I = J1, nK 以及 I = J1, nK × J1, mK 的情况，下面，我们\n考虑 I = {(i, j) ∈ J1, nK2 | i < j} 或 I = {(i, j) ∈ J1, nK2 | i ≤ j}。\nRemarque 1.15\n对任意族 (ai,j )1≤i≤j≤n 有\nj\nn X n X\nn\nai,j = ai,j =\nX X X\nai,j .\n1≤i≤j≤n j=1 i=1 i=1 j=i\ni\n1 2 3 4 ··· n\nj\n1 a1,1\n2 a1,2 a2,2\n3 a1,3 a2,3 a3,3\n4 a1,4 a2,4 a3,4 a4,4\n.. .. .. .. .. ...\n. . . . .\nn a1,n a2,n a3,n a4,n ··· an,n\nExemple 1.16\n考虑族 (ai,j )1≤i≤j≤4 ，其值由下表给出，计算\nS=\nX\nai,j .\n1≤i≤j≤4\ni\n1 2 3 4\nj\n1 2\n2 1 -1\n3 -2 6 -6\n4 2 1 -2 5\n两种自然顺序："
   },
   {
    "n": 6,
    "head": [
     "Exercice 1.17",
     "Remarque 2.1"
    ],
    "text": "2 计数原理 6\n• 先逐行求和，再相加：\nj\n4 \u0012X \u0013\nS= ai,j = 2 + 0 − 2 + 6 = 6.\nX\nj=1 i=1\n• 先逐列求和，再相加：\n4 \u0012X\n4 \u0013\nS= ai,j = 3 + 6 − 8 + 5 = 6.\nX\ni=1 j=i\nExercice 1.17\n计算：\n• min{i, j}\nP\n1≤i≤j≤n\n• i\nP\nj\n1≤i≤j≤n\n2 计数原理\n目标:\n• 组合数的基本性质\n• 利用二项式定理（+复数）求和。\nRemarque 2.1\n回忆：\n• 0! = 1,\n• 从 n 个不同元素中取出 m 个元素的排列数：\nn!\nAnm := = n(n − 1)(n − 2) · · · (n − m + 1)\n(n − m)!\n• 从 n 个不同元素中取出 m 个元素的组合数：\n!\nn n!\nn\nCm = :=\nm m!(n − m)!\n• 二项式定理\nn\n!\nn n−k k\n(a + b) = n\nX\na b\nk=0 k"
   },
   {
    "n": 7,
    "head": [
     "Proposition 2.2",
     "Exemple 2.3"
    ],
    "text": "2 计数原理 7\nProposition 2.2\n• 对任意 k ∈ J1, nK, ! !\nn n\n= .\nk n−k\n• 对任意 k ∈ J1, nK,\nn−1\n! !\nn\nk =n .\nk k−1\n• 对任意 k ∈ J1, nK,\nn−1 n−1\n! ! !\nn\n= + .\nk k k−1\nExemple 2.3\n证明二项式定理：令 x, y ∈ R （或 C）。对任意 n ∈ N\nn\n!\nn k n−k\n(x + y) = n\nX\nx y .\nk=0 k\n证明. 对任意 n ∈ N, 我们令\nn\n!\nn k n−k\nP (n) : (x + y) = n\nX\nx y .\nk=0 k\n我们对n用数学归纳法证明 P (n)。\n• 初始：当n = 0时，等式显然。\n• 归纳：当n = m ≥ 0时，假定 P (m) 成立。则\nm\n!\nm k m−k\n(x + y)\nm+1\n= (x + y)\nX\nx y\nk=0 k\nm m\n! !\nm k+1 m−k X m k m+1−k\n= +\nX\nx y x y\nk=0 k k=0 k\nm+1 m\n! !\nm m k m+1−k\n= k m+1−k\n+\nX X\nx y x y\nk=1 k−1 k=0 k\nm+1\nm + 1 k m+1−k\n!\n=\nX\nx y ,\nk=0 k\n最后一个等式我们用到\nm+1\n! ! !\nm m\n+ = (1 ≤ k ≤ m).\nk−1 k k\n则 P (m + 1) 成立。"
   },
   {
    "n": 8,
    "head": [
     "Exemple 2.4",
     "P 1 n"
    ],
    "text": "2 计数原理 8\n由数学归纳法原理，对任意 n ∈ N，P (n) 都成立，即二项式定理成立。\nExemple 2.4\n计算：\nn \u0010 \u0011\nP n\n(i) k\nk=0\nn \u0010 \u0011\nk nk\nP\n(ii)\nk=0\nn \u0010 \u0011\nP 1 n\n(iii) k+1 k\nk=0\nn \u0010 \u0011\n(−1)k nk\nP\n(iv)\nk=0\n⌊n/2⌋\nP \u0010 \u0011\nn\n(v) 2k\nk=0\n⌊n/2⌋ \u0010 \u0011\n(−1)k 2k\nn\nP\n(vi)\nk=0\n⌊n/3⌋\nP \u0010 \u0011 ⌊(n−1)/3⌋ \u0010 \u0011 ⌊(n−2)/3⌋ \u0010 \u0011\nn\n, n\n, n\nP P\n(vii) 3k 3k+1 3k+2\nk=0 k=0 k=0\n证明. (i) 由二项式定理\nn n\n! !\nn k n−k X n\n(1 + 1) = n\n1 1 = = 2n .\nX\nk=0 k k=0 k\n(ii) 对任意 k ∈ J1, nK，我们有\n(n − 1)! n−1\n! !\nn n!\nk =k· =n· =n .\nk k!(n − k)! (k − 1)!(n − k)! k−1\n则\nn n n\nn−1 X n−1\nn−1\n! ! ! !\nn n\n= = =n = n2n−1 .\nX X X\nk k n\nk=0 k k=1 k k=1 k − 1 k=0 k\n(iii) 对任意 k ∈ J0, nK，我们有\n1 1 1 (n + 1)! 1 n+1\n! !\nn n!\n= · = · = .\nk+1 k k + 1 k!(n − k)! n + 1 (k + 1)!(n − k)! n+1 k+1\n则\nn\n1 n\n1 n+1 1 X n+1\nn+1\n1 \u0010 n+1\n! ! ! !\nn \u0011\n= = −1 = 2 −1\nX X\nk=0 k + 1 k k=0 n + 1 k + 1 n + 1 k=0 k n+1"
   },
   {
    "n": 9,
    "head": [],
    "text": "2 计数原理 9\n(iv) 由二项式定理\nn\n!\nn\n(1 − 1) = n\n(−1)k = 0.\nX\nk=0 k\n(v) 令\n⌊n/2⌋ ! ⌊(n−1)/2⌋ !\nn n\nS1 = S2 =\nX X\n, .\nk=0 2k k=0 2k + 1\n由二项式定理\n(1 + 1)n = S1 + S2 = 2n , (1 − 1)n = S1 − S2 = 0\n解得\nS1 = S2 = 2n−1 .\n(vi) 设 ω = e2πi/4 = i，则\nn\n!\nn k\n(1 + i) = n\nX\ni .\nk=0 k\n取实部：\nn\n! ⌊n/2⌋ !\nn n\nRe(1 + i) =n\n(−1) =\nk/2\n(−1)k\nX X\n.\nk=0 k k=0 2k\nk even\n√\n另外一方面， 1 + i = 2 eπi/4 ，故\n\u0010 √ \u0011 nπ\nRe(1 + i)n = Re ( 2eπi/4 )n = 2n/2 cos .\n4\n从而\n⌊n/2⌋ !\nn nπ\n(−1) k\n= 2n/2 cos\nX\n.\nk=0 2k 4\n(vii) 对 m = 0, 1, 2 记\n⌊(n−m)/3⌋ !\nn\nSm =\nX\n.\nk=0 3k + m\n令 ω = e2πi/3 为三次单位根，满足 1 + ω + ω 2 = 0。二项式定理给出\n\n\n\n\n\n(1 + 1)n = S0 + S1 + S2 = 2n ,\n\n\n(1 + ω)n = S + ωS1 + ω 2 S2 = enπi/3 ,\n0\n\n(1 + ω 2 )n = S\n0 + ω S1 + ωS2 = e\n−nπi/3\n\n2\n.\n\n三式相加，利用 1 + ω + ω 2 = 0 得\n3S0 = 2n + enπi/3 + e−nπi/3 ."
   },
   {
    "n": 10,
    "head": [
     "Remarque 2.5",
     "Exercice 2.6"
    ],
    "text": "2 计数原理 10\n同理\n3S1 = 2n + ω 2 enπi/3 + ωe−nπi/3 ,\n3S2 = 2n + ωenπi/3 + ω 2 e−nπi/3 .\n即得\n1 n nπ\n\u0012 \u0013\nS0 = 2 + 2 cos ,\n3 3\n1 n (n + 4)π\n\u0012 \u0013\nS1 = 2 + 2 cos ,\n3 3\n1 n (n + 2)π\n\u0012 \u0013\nS2 = 2 + 2 cos .\n3 3\nRemarque 2.5\n⌊n/m⌋\nP \u0010 \u0011\nn\n可以把方法推广到一般情况： mk\n。\nk=0\n令 ω = e2πi/m ，对任意0 ≤ p ≤ m − 1，令\n[ n−p ] !\nm\nn\nSp :=\nX\n.\nk=0 mk + p\n对任意0 ≤ j ≤ m − 1，我们有\nn−p\nm−1 [ m ] ! m−1 [ n−p ] ! m−1\nn m\nn\n(1 + ω j )n = ω j(mk+p) = ω jp = Sp · ω jp .\nX X X X X\np=0 k=0 mk + p p=0 k=0 mk + p p=0\n（这里我们用到ω mk+p = ω p ）我们有m个方程，m个未知数。从而可以求得S0 ，· · · ，\nSm−1 。\nExercice 2.6\n计算：\n⌊n/4⌋\nP \u0010 \u0011 ⌊(n−1)/4⌋ \u0010 \u0011 ⌊(n−2)/4⌋ \u0010 \u0011 ⌊(n−3)/4⌋ \u0010 \u0011\n• n n n n\n.\nP P P\n4k\n, 4k+1\n, 4k+2\n, 4k+3\nk=0 k=0 k=0 k=0\n⌊n/2⌋\nP \u0010 \u0011\n• n\n2k+1\n(−1)k . （注意这边有 (−1)k ，所以不能直接用上述注记）\nk=0"
   }
  ]
 },
 {
  "file": "6.+arithmetic+on+Z.pdf",
  "sha256": "18b8e6f29d43d1f37a918815fb776d508e1eb514c515fb70656082ac65fe52ce",
  "pages": [
   {
    "n": 1,
    "head": [
     "1.1 因子与倍数",
     "Remarque 1.1: 良序原理",
     "Définition 1.2: 整除",
     "Remarque 1.3",
     "Proposition 1.4"
    ],
    "text": "1 整除关系 1\n1 整除关系\n目标:\n• 整除的定义与性质。\n• 带余除法。\n（注意负数的情况）\n1.1 因子与倍数\nRemarque 1.1: 良序原理\n任意子集 S ⊆ N 均含有最小元，即存在 m ∈ S 使得\n∀x ∈ S, m ≤ x.\nDéfinition 1.2: 整除\n设 a, b ∈ Z。若存在 k ∈ Z 使 a = kb，则称 b 整除 a，记作 b | a （否则记作 b ∤ a）。\n此时也称 b 是 a 的因子（或 因数），a 是 b 的倍数。\nRemarque 1.3\n• 全体倍数记作 bZ = {bq | q ∈ Z}。\n• 1 与 −1 整除所有整数（即 1 | n, −1 | n）；0 是任何整数的倍数（即 n | 0），但\n只被自身整除。\nProposition 1.4\n设 a, b, d ∈ Z。\n(i) （自反性）我们有 a | a。\n(ii) （传递性）若 d | a，且 a | b，则 d | b。\n(iii) （线性组合）若 d | a 且 d | b，则对任意 u, v ∈ Z 有 d | (au + bv)。\n(iv) （消去律）设 n ∈ N≥1 ，则 bn | an ⇐⇒ b | a。\n(v) （大小估计）若 a ̸= 0 且 b | a，则 |b| ≤ |a|，故非零整数的因子有限。\n(vi) 我们有 a | b 且 b | a ⇐⇒ |a| = |b|。\n证明. (i) （自反性）我们有 a = a · 1，因此 a | a。"
   },
   {
    "n": 2,
    "head": [
     "Remarque 1.5",
     "Exemple 1.6: 平凡与非平凡分解",
     "1.2 带余除法",
     "Théorème 1.7: 带余除法"
    ],
    "text": "1 整除关系 2\n(ii) （传递性）由 d | a，a | b，存在 k, ℓ ∈ Z 使得 a = dk， b = aℓ。故 b = d(kℓ)。因此\nd | b。\n(iii) （线性组合）若 d | a，d | b，则存在 k, ℓ ∈ Z 使得 a = dk，b = dℓ，于是\nau + bv = d(ku + ℓv).\n因此 d | (au + bv)。\n(iv) （消去律）若 bn | an，则存在 k ∈ Z 使得 an = bn · k 所以 a = bk（因 n ̸= 0），反之\n显然。\n(v) （大小估计）若 a ̸= 0 且 b | a，则存在 k ∈ Z \\ {0} 使得 a = bk。故 |a| = |b| · |k| ≥ |b|。\n从而非零整数的因子个数有限。\n(vi) 若 a | b，b | a，则存在 k, ℓ ∈ Z 使得 b = ak，a = bℓ。于是 a = a(kℓ)。若 a ̸= 0 则\nkℓ = 1，因此 |k| = |ℓ| = 1，由此可知 |a| = |b|；若 a = 0 则 b = 0，亦满足 |a| = |b|。\n反之，若 |a| = |b| 显然互相整除。\nRemarque 1.5\n由 (v) 可知，若 |b| > |a|，则 b ∤ a。\nExemple 1.6: 平凡与非平凡分解\n整数 220 可写成\n220 = 2 × 110, 220 = (−1) × (−220), 220 = 220 × 1, 220 = 20 × 11.\n其中 220 = (−1) × (−220) 与 220 = 220 × 1 称为平凡分解，其余为非平凡分解。\n1.2 带余除法\nThéorème 1.7: 带余除法\n对任意 a ∈ Z 与 b ∈ Z，存在唯一的 (q, r) ∈ Z × N 满足\na = bq + r, 0 ≤ r < |b|.\nq 称为商，r 称为余数。特别地， b | a ⇐⇒ 余数 r = 0。"
   },
   {
    "n": 3,
    "head": [
     "Remarque 1.8",
     "Exemple 1.9",
     "Exemple 1.10"
    ],
    "text": "1 整除关系 3\n证明. • （存在性）令 $ %\na\nq= · sgn(b), r = a − bq.\n|b|\n由向下取整定义有 $ %\na a\n0≤ − < 1,\n|b| |b|\n两边乘以正数 |b| 得 $ %\na\n0 ≤ a − |b| < |b|.\n|b|\n注意到 b = |b| · sgn(b)，于是\n$ %\na\nr = a − bq = a − |b|\n|b|\n满足 0 ≤ r < |b|，存在性得证。\n• （唯一性）假设另有 (q ′ , r′ ) 满足\na = bq ′ + r′ , 0 ≤ r′ < b.\n两式相减得\nb(q − q ′ ) = r′ − r.\n于是 b | r′ − r。但 |r′ − r| < b，由 Remarque 1.5，因此必有 r′ − r = 0，即 r′ = r，进\n而 q ′ = q。唯一性得证。\nRemarque 1.8\n注意这边我们不要求 a、b 为正整数。\nExemple 1.9\n对 a = −17，b = 5：\n−17 = 5 · (−4) + 3, 0 ≤ 3 < 5.\n故商 q = −4，余数 r = 3。\nExemple 1.10\n对 a = 53，b = −7：\n53 = (−7) · (−7) + 4, 0 ≤ 4 < 7.\n故商 q = −7，余数 r = 4。"
   },
   {
    "n": 4,
    "head": [
     "2.1 素数",
     "Définition 2.1",
     "Théorème 2.2: 欧几里得"
    ],
    "text": "2 素数、最大公约数与最小公倍数 4\n2 素数、最大公约数与最小公倍数\n目标:\n• 素数与唯一分解定理。\n• 辗转相除法在最大公约数以及 Bézout 恒等式的应用（计算！！）。\n2.1 素数\nDéfinition 2.1\n若整数 p ≥ 2 的正因子只有 1 与 p，则称 p 为素数。\nThéorème 2.2: 欧几里得\n(i) 任何 n ≥ 2 都有素因子。\n(ii) 素数集合无限。\n证明. (i) 对 n ≥ 2，设\nP (n) : n 有素因子.\n我们将对 n 用（第二）数学归纳法证明 P (n)。\n• （初始）当 n = 2 时， p = 2 就是 n 的一个素因子。所以 P (2) 成立。\n• （归纳）设 n ≥ 2，并假设所有整数 k ∈ {2, 3, . . . , n} 都有素因子。下证 n + 1 也\n满足该性质，分两种情况讨论。\n情况 1： n + 1 是素数。此时 p = n + 1 本身就是 n + 1 的素因子。\n情况 2： n + 1 不是素数。按定义，n + 1 存在一个正因子 d，使得 d ̸= 1 且\nd ̸= n + 1。于是 d ∈ {2, 3, . . . , n}。根据归纳假设，可取一个素数 p 使得 p | d。整\n除关系具有传递性：由 p | d 且 d | n + 1，即得 p | n + 1。\n综上，n + 1 必有素因子，归纳完成。\n(ii) 反证法。假设素数只有有限个，记为 p1 , p2 , . . . , pk 。构造正整数\nN = p1 p2 · · · pk + 1.\n由于 N ≥ 2，据“任何大于等于 2 的整数必有素因子”可知存在素数 p 使得 p | N 。\n按假设，这个 p 必等于某个 pi （1 ≤ i ≤ k），于是 p | p1 p2 · · · pk 。从而 p 整除差\nN − p1 p2 · · · pk = 1,"
   },
   {
    "n": 5,
    "head": [
     "Exemple 2.3",
     "2.2 最大公约数与最小公倍数",
     "Définition 2.4: 最大公约数（法语缩写 PGCD）",
     "Définition 2.5: 最小公倍数（法语缩写 PPCM）",
     "Remarque 2.6"
    ],
    "text": "2 素数、最大公约数与最小公倍数 5\n这是不可能的。矛盾说明素数无限。\nExemple 2.3\n• 整数 2 是唯一的偶素数，因为它的正因子只有 1 与 2。\n• 整数 3 是最小的奇素数素数，其正因子仅为 1 与 3。\n• 整数 4 不是素数，因为它有额外的正因子 2；同样，6 也不是素数，其正因子为\n1, 2, 3, 6。\n2.2 最大公约数与最小公倍数\nDéfinition 2.4: 最大公约数（法语缩写 PGCD）\n对任意 a, b ∈ Z，若整数 d ∈ N 满足\n• d | a 且 d | b（d 是公约数）；\n• 对任意整数 c，若 c | a 且 c | b，则 c | d（d 被所有公约数整除），\n则称 d 为 a 与 b 的最大公约数，记作 gcd(a, b)。\n若\ngcd(a, b) = 1,\n则称 a 与 b 互素（或互质）。\nDéfinition 2.5: 最小公倍数（法语缩写 PPCM）\n对任意整数 a, b ∈ Z，若整数 m ∈ N 满足\n• a | m 且 b | m（m 是公倍数）；\n• 对任意整数 k，若 a | k 且 b | k，则 m | k（m 整除所有公倍数），\n则称 m 为 a 与 b 的最小公倍数，记作 lcm(a, b)。\nRemarque 2.6\n设 a, b ∈ Z。则\na = b = 0 ⇐⇒ gcd(a, b) = 0.\n因此，若 a, b 不全为 0，则 gcd(a, b) ≥ 1。"
   },
   {
    "n": 6,
    "head": [
     "Exemple 2.7",
     "Remarque 2.8",
     "Théorème 2.9: 大小刻画"
    ],
    "text": "2 素数、最大公约数与最小公倍数 6\nExemple 2.7\n设 a, b ∈ Z。若 a | b，则\ngcd(a, b) = |a| lcm(a, b) = |b|.\n例如\ngcd(3, −9) = 3, lcm(3, −9) = 9;\ngcd(123, 0) = 123, lcm(123, 0) = 0;\ngcd(0, 0) = 0, lcm(0, 0) = 0.\nRemarque 2.8\n对任意 a ∈ Z，我们有\ngcd(a, 0) = a, lcm(a, 0) = 0.\n因此我们可以考虑两者都不为0的情况。\nThéorème 2.9: 大小刻画\n对整数 a, b ∈ Z \\ {0}，\n(i) 最大公约数 gcd(a, b) 是集合\n{d ∈ N≥1 : d | a 且 d | b}\n中的最大元（按通常大小序 ≤）。\n(ii) 最小公倍数 lcm(a, b) 是集合\n{m ∈ N≥1 : a | m 且 b | m}\n中的最小元（按同样大小序 ≤）。\n证明. (i) 该集合非空（含 1）且有上界 |a|（因任何公约数不超过 |a|），故必存在最大元，\n记为 g。由最大性，任何公约数 d 满足 d ≤ g；反之，若 d | a 且 d | b，则 d ≤ g。因此 g\n满足最大公约数的定义，且最大元唯一。\n(ii) 该集合非空（含 |ab|）且良序，故存在最小元，记为 ℓ。由最小性，任何公倍数 m\n满足 ℓ ≤ m；反之，若 a | m 且 b | m，则 ℓ ≤ m。因此 ℓ 满足最小公倍数的定义，且最小\n元唯一。"
   },
   {
    "n": 7,
    "head": [
     "2.3 辗转相除法与 Bézout 恒等式",
     "Lemma 2.10: 欧几里得引理",
     "Remarque 2.11: 辗转相除法（欧几里得算法）",
     "Exemple 2.12"
    ],
    "text": "2 素数、最大公约数与最小公倍数 7\n2.3 辗转相除法与 Bézout 恒等式\nLemma 2.10: 欧几里得引理\n若 a = bq + r (0 ≤ r < b)，则\ngcd(a, b) = gcd(b, r).\n证明. 令 d = gcd(a, b)，d′ = gcd(b, r)。\n1. 因 d | a 且 d | b，由 r = a − bq 得 d | r，故 d 是 b, r 的公约数。由 Proposition 1.4\n(v)， d ≤ d′ 。\n2. 反之，d′ | b 且 d′ | r，故 d′ | bq+r = a，于是 d′ 也是 a, b 的公约数。由 Proposition 1.4\n(v)，从而 d′ ≤ d。\n综上 d = d′ 。\nRemarque 2.11: 辗转相除法（欧几里得算法）\n• 输入： 整数 a, b，不全为零。\n• 输出： gcd(a, b)。\n步骤：\n(i) 关键思路： 反复执行带余除法\na = bq + r, 0 ≤ r < |b|\n直至余数为零；此时以 |b| 作为当前最大公约数。\n(ii) 更新规则： 每次迭代令\n(a, b) ← (b, r).\n(iii) 终止条件： 当 b = 0 时停止，输出 |a|。\nExemple 2.12\n求 a = 1071 与 b = 462 的最大公约数。由辗转相除法：\n1071 = 2 · 462 + 147,\n462 = 3 · 147 + 21,\n147 = 7 · 21 + 0."
   },
   {
    "n": 8,
    "head": [
     "Remarque 2.13",
     "Exemple 2.14",
     "Remarque 2.15",
     "Théorème 2.16: Bézout 定理"
    ],
    "text": "2 素数、最大公约数与最小公倍数 8\n末次非零余数为 21，故 gcd(1071, 462) = 21。由 Proposition 2.23 （下面将证明），\n我们有\n1071 × 462\nlcm(1071, 462) = = 23562.\ngcd(1071, 462)\nRemarque 2.13\n也可以写成：我们有\ngcd(1071, 462) = gcd(1071 − 2 × 462, 462) = gcd(147, 462)\n= gcd(147, 462 − 3 × 147) = gcd(147, 21)\n=21.\nExemple 2.14\n求 a = 884 与 b = −260 的最大公约数。由辗转相除法：\n884 = (−3) · (−260) + 104,\n−260 = (−3) · 104 + 52,\n104 = 2 · 52 + 0.\n末次非零余数为 52，故 gcd(884, −260) = 52。由 Proposition 2.23 （下面将证明），\n我们有\n884 × 260\nlcm(884, −260) = = 4420.\ngcd(884, −260)\nRemarque 2.15\n也可以写成：我们有\ngcd(884, −260) = gcd(884, 260) = gcd(884 − 3 × 260, 260)\n= gcd(104, 260) = gcd(104, 260 − 2 × 104)\n= gcd(104, 52) = 52.\nThéorème 2.16: Bézout 定理\n对任意 a, b ∈ Z，存在 (u, v) ∈ Z2 使得\nau + bv = gcd(a, b)."
   },
   {
    "n": 9,
    "head": [
     "Corollaire 2.17"
    ],
    "text": "2 素数、最大公约数与最小公倍数 9\n证明. 不妨设 b ̸= 0（否则 gcd(a, 0) = |a|，取 u = sgn(a), v = 0 即可）。对整数 b 做欧几里\n得算法：\na = bq0 + r1 , 0 < r1 < |b|,\nb = r1 q1 + r2 , 0 < r2 < r1 ,\nr1 = r2 q2 + r3 , 0 < r3 < r2 ,\n..\n.\nrk−2 = rk−1 qk−1 + rk , 0 < rk < rk−1 ,\nrk−1 = rk qk + 0.\n末次非零余数 rk 即为 gcd(a, b)。\n从倒数第二式开始，依次把 rk 表成前两项的整系数线性组合：\nrk = rk−2 − rk−1 qk−1 .\n再向上回代，每次消去中间余数，最终得到\nrk = au + bv, u, v ∈ Z.\n因而 gcd(a, b) = au + bv，定理得证。\nCorollaire 2.17\n令 a, b, m ∈ Z。则 gcd(a, b) | m ⇐⇒ 存在 (u, v) ∈ Z2 使得\nau + bv = m.\n证明. 设 d = gcd(a, b)。\n• ”⇒” 若 d | m，则存在 k ∈ Z 使得 m = dk。根据 Bézout 定理，存在 u0 , v0 ∈ Z 使得\nau0 + bv0 = d.\n两边乘以 k 得\na(u0 k) + b(v0 k) = dk = m.\n因此 u = u0 k, v = v0 k 即为所求。\n• ”⇐” 若存在 u, v ∈ Z 使 au + bv = m。因为 d | a 且 d | b，所以 d | (au + bv)，从而\nd | m。"
   },
   {
    "n": 10,
    "head": [
     "Corollaire 2.18",
     "Remarque 2.19: 扩展欧几里得算法",
     "Exemple 2.20",
     "Exemple 2.21"
    ],
    "text": "2 素数、最大公约数与最小公倍数 10\nCorollaire 2.18\n设 a, b ∈ Z 不全为 0。则 a, b 互素 ⇐⇒ 存在 m, n ∈ Z 使 am + bn = 1\nRemarque 2.19: 扩展欧几里得算法\n对任意非零 a, b ∈ Z，按下表迭代可得到 gcd(a, b) 及 Bézout 系数 x, y：\nx y q ax + by 辗转相除法\n1 0 0 a\n0 1 0 b\n1 −q0 q0 r1 a = bq0 + r1\n.. .. .. .. ..\n. . . . .\nxk−1 yk−1 qk−1 rk rk−2 = rk−1 qk−1 + rk\nxk yk qk rk+1 rk−1 = rk qk + rk+1\nxk−1 − qxk yk−1 − qyk qk+1 rk+2 rk = rk+1 qk+1 + rk+2\n.. .. .. .. ..\n. . . . .\n每一步用上一行对当前行做带余除法，直至余数为 0。倒数第二行的 x, y 即为所求。\nExemple 2.20\n求 gcd(19, 7) 及 Bézout 系数。\n19 = 2 · 7 + 5\n7=1·5+2\n5=2·2+1\n倒代得 1 = 3 · 19 − 8 · 7，故 (u, v) = (3, −8) 是一组 Bézout 系数。\nExemple 2.21\n求 gcd(437, 667) 及 Bézout 系数。\n迭代过程如下："
   },
   {
    "n": 11,
    "head": [
     "Lemma 2.22: 高斯引理",
     "Proposition 2.23"
    ],
    "text": "2 素数、最大公约数与最小公倍数 11\nx y q ax + by 辗转相除法\n1 0 0 437\n0 1 0 667\n1 0 0 437 437 = 667 × 0 + 437\n−1 1 1 230 667 = 437 × 1 + 230\n2 −1 1 207 437 = 230 × 1 + 207\n−3 2 1 23 230 = 207 × 1 + 23\n0 207 = 23 × 9\n得到 gcd(437, 667) = 23，且\n(−3) · 437 + 2 · 667 = 23.\nLemma 2.22: 高斯引理\n设 a, b, d ∈ Z。若 d | ab 且 gcd(a, d) = 1，则 d | b。\n证明. 由 gcd(a, d) = 1 知存在整数 x, y 使\nax + dy = 1.\n两边同乘 b 得\n(ab)x + (bd)y = b.\n因 n | ab，故 n 整除左侧两项，从而 n | b。\n最大公约数与最小公倍数有下列的数量关系。\nProposition 2.23\n对 a, b ∈ Z 有\ngcd(a, b) · lcm(a, b) = |ab|.\n证明. 令 d = gcd(a, b)。由 gcd 的定义，存在 x, y ∈ Z 使得\na = dx, b = dy, gcd(x, y) = 1.\n下面证明 lcm(a, b) = |dxy|。首先 a | |dxy| = |ay|，b | |dxy|，则 |dxy| 是 a, b 的公倍数。令\nm 是 a 与 b 的任一公倍数，设 m = aa1 = bb1 ，其中 a1 , b1 ∈ Z。则\nm = dxa1 = dyb1 ,"
   },
   {
    "n": 12,
    "head": [
     "2.4 唯一素因子分解",
     "Proposition 2.24"
    ],
    "text": "2 素数、最大公约数与最小公倍数 12\nxa1 = yb1 .\n由 gcd(x, y) = 1 且 x | yb1 ，得 x | b1 （高斯引理 ??）。设 b1 = xt，则\nm = bb1 = (dy)(xt) = dxyt.\n所以 |dxy| | m。上述过程对任意公倍数 m 成立，所以 lcm(a, b) = |dxy|，从而\ngcd(a, b) · lcm(a, b) = d · |dxy| = |d2 xy| = |ab|.\n2.4 唯一素因子分解\nProposition 2.24\n设 p 为素数，k ≥ 1，n1 , . . . , nk ∈ Z。若 p | n1 · · · nk ，则 ∃i, p | ni .\n证明. 对任意 k ∈ N≥1 ，设\nP (k) : 对任意 n1 , . . . , nk ∈ Z, 若 p | n1 · · · nk ，则存在 i 使得 p | ni .\n我们用数学归纳法证明 P (k)。\n• 初始：k = 1 时， P (1) 显然成立。\n• 归纳：设结论对 k 成立，考虑 k + 1 个整数之积\nN = n1 · · · nk · nk+1 .\n记 A = n1 · · · nk ，则 N = A · nk+1 。\n若 p | nk+1 ，则已得证；否则 p ∤ nk+1 ，因 p 为素数，故\ngcd(p, nk+1 ) = 1.\n由 Lemma 2.22 得\np | A (= n1 · · · nk ).\n由归纳假设，存在 i ∈ {1, . . . , k} 使 p | ni 。综上所述， P (k + 1) 成立。\n由数学归纳法原理，命题成立。"
   },
   {
    "n": 13,
    "head": [
     "Théorème 2.25: 唯一素因子分解",
     "Exemple 2.26"
    ],
    "text": "2 素数、最大公约数与最小公倍数 13\nThéorème 2.25: 唯一素因子分解\n任何整数 n ∈ Z \\ {0, −1, 1} 可唯一地写成\nn = εp1 p2 · · · pm ,\n其中 ε ∈ {−1, 1}，m ≥ 1，pi 为素数（不计顺序唯一）。\n证明. 我们只需证明 n ∈ N≥2 的情况，因为当 n ∈ Z≤−2 时，由 −n ∈ N≥2 可得定理对 n 也\n成立。\n存在性 对 n ≥ 2 做第二数学归纳法。\n• 初始：n = 2 已是素数，成立。\n• 归纳：设所有 2 ≤ k < n 皆可表为素数乘积。若 n 为素数，则自身即为一项；若 n 为\n合数，则 n = ab (1 < a, b < n)。由归纳假设，a, b 皆可表为素数乘积，合并即得 n 的\n分解。存在性得证。\n唯一性 假设存在反例，取最小反例 n ≥ 2：\nn = p1 · · · pr = q1 · · · qs\n（两组素因子不完全相同）。因 p1 | n，故 p1 | q1 · · · qs 。由 Lemma 2.10，存在 qj 使 p1 | qj ，\n于是 p1 = qj 。两边约去 p1 后得到比 n 小且仍有两组不同素因子的整数，与「最小反例」\n假设矛盾。唯一性得证。\nExemple 2.26\n• 360 = 23 × 32 × 5\n• 60 = 2 × 2 × 3 × 5 = 22 × 3 × 5\n• 1001 = 7 × 11 × 13\n• −84 = −1 × 22 × 3 × 7"
   }
  ]
 }
]