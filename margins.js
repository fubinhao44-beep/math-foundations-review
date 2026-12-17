// Chapter and original PDF page, one-based
const margins=Object.fromEntries(String.raw`
1.1|三位守护者各自说的是一个复合命题。否定合取只能保证至少一支为假，不能把每句话的每一部分都判假。|Each guardian makes a compound claim. A false conjunction needs at least one false part, not two.
1.4|“若 P 则 Q”中 P 充分，Q 必要。不要把“只有 Q 才 P”误写为 Q 推出 P。|P is sufficient and Q necessary for “if P then Q”. “P only if Q” points in the same direction.
1.7|有 n 个不同变元时才有 2ⁿ 行。重复出现的同一个字母共享真值。能满足不代表永真。|Count distinct variables only. Repeated occurrences share one value. Satisfiability is weaker than tautology.
1.8|证明传递性时，只考察两条蕴含都真且 P 真这一种危险情形。由 P 得 Q，再得 R，排除结论假的可能。|For transitivity only the case of both implications true and P true could cause trouble. Derive Q and then R, excluding a false conclusion.
1.12|对角线论证只假设满射就会矛盾，故比“不存在双射”更强。空集的存在也可通过从任意已有集合筛出 x≠x 的元素得到。|The diagonal proof already contradicts surjectivity. For existence of the empty set, separate elements satisfying x≠x from an existing set.
1.13|空集与只含空集的集合分别有 0、1 个元素。证明空集包含于 A 时，条件“x 属于空集”永远不成立，蕴含恒真。|The empty set and its singleton have sizes zero and one. Inclusion in A holds vacuously since membership in the empty set never holds.
1.14|取补前统一全集。若分别在不同全集中取补，德摩根等式左右可能连讨论范围都不同。|Fix a common universe before taking complements. Different universes may change the identity.
1.16|否定“恰好一人”包含两种情况，零人或至少两人。不能只写“没有人”。|Negating “exactly one” allows both no witnesses and at least two.
2.2|同为平方函数但定义域不同，或同为正弦函数但陪域不同，按课件判据都不相等。原像是集合，空原像也合法。|A domain change for squaring or a codomain change for sine changes the map here. A preimage is a set and may be empty.
2.3|平方函数限制定义域到非负实数后是单射，但若陪域仍为全体实数就不是满射。两端均取非负实数时才成为双射。|Squaring nonnegative inputs is injective but misses negative real targets. Restrict both source and target to nonnegative reals for a bijection.
2.6|逆映射不是函数值的倒数。单验 g(f(x))=x 只能排除撞点，不能说明陪域中每一点都被命中。|An inverse map differs from a reciprocal. Checking g(f(x))=x prevents collisions but leaves open whether every target is hit.
2.7|给单射的像内各点指定唯一原像，像外点统一送到定义域的某个固定元，就得到左逆。右逆则从每个非空纤维选一个元素。|To build a left inverse, assign the unique preimage on the image and a fixed domain value elsewhere. A right inverse selects a member of each nonempty fibre.
2.10|有界性中的常数必须先于 x 选定。取 M=f(x) 只给出依赖 x 的数，不能证明统一上界。|A bound must be chosen before x. Taking M=f(x) provides no uniform bound.
2.12|仅凭分段写法不能断言非初等。例如绝对值也能写成平方的平方根。课件举出的符号和取整函数有跳跃。|A piecewise description alone does not rule out an elementary expression. Absolute value is the square root of a square. Sign and floor have jumps.
2.14|传递性中的中间元素必须衔接。原定义 3.4 的第二个关系应读作 yRz。每个等价类是 E 的子集，商集是幂集的子集。|The middle element must link the two relations. Read the second premise of Definition 3.4 as yRz. Classes are subsets of E and the quotient is a subset of its power set.
2.17|练习 3.14 中 (a)、(d) 成立。(b) 缺传递。(c) 缺全部三条，相差 1 连续两次会变成相差 2。(e) 只对称，取值对 (0,1)、(1,0)、(0,1) 可否定传递。|In 3.14, (a) and (d) work. Case (b) fails transitivity. Case (c) fails all three laws since a difference of one doubles in a chain. Case (e) is only symmetric. Use (0,1), (1,0), (0,1) to refute transitivity.
2.19|只证明“同块”是等价关系尚未证明双射。还要验证两次构造的两种复合都回到原对象。|Checking the same-block relation alone does not prove a bijection. Verify both round trips.
2.23|在无限集上，n ↦ n+1 是自然数到自身的单射，却漏掉 0。容斥的关键是每个属于 r 个集合的元素净计一次，由 (1−1)ʳ 展开可见。|On the naturals the shift n ↦ n+1 is injective but misses zero. In inclusion–exclusion an element in r sets contributes exactly once by expanding (1−1)ʳ.
2.24|按大小 p 分组时必须包括 p=0 和 p=n。课件末式的计数对象是幂集，不能写成原集合的大小。|Include p=0 and p=n. The last count is of subsets, not elements of the original set.
3.4|正切在每一支上严格递增，但跨过 π/2 后跳到负值，不能由分支单调性推出整个定义域上单调。|Tangent is strictly increasing per branch. Crossing π/2 jumps to negative values, so the full domain is not monotone.
3.6|1+tan²x=sec²x 需要 cos x≠0。1+cot²x=csc²x 需要 sin x≠0。诱导公式先按 π/2 倍数的奇偶选函数，再按象限选符号。|The secant identity needs nonzero cosine, the cosecant identity nonzero sine. For shifts by multiples of π/2 choose the function by parity and the sign by quadrant.
3.7|余弦差的负号很容易漏掉。取 a=π、b=0 检验，左边应为 −2。|Check the leading minus in the cosine difference with a=π and b=0. The result must be −2.
3.8|辅助角若推广到任意实系数，需要按 (a,b) 选象限。简单取反正切可能差 π。两系数都为零时振幅为零。|For general real coefficients choose the quadrant from (a,b). Plain arctangent may be off by π. Two zero coefficients give zero amplitude.
3.10|主值范围决定根号前的符号。arcsin(sin x)=x 只对主区间中的 x 成立。|Principal ranges determine square-root signs. Inverting sine returns the input only on its principal interval.
3.14|复数没有通常用于实数的大小次序。三角不等式比较的是模。模相等只表示在同一个以原点为圆心的圆上。|The triangle inequality compares real magnitudes. Equal moduli only place the points on the same circle about zero.
3.18|极限证明在 θ=0 时直接成立。其余情况要用 arctan t 与 t 在零点等价，以及三角函数的连续性。|At θ=0 the limit is direct. Otherwise use the small-angle equivalence of arctan t and t and continuity of sine and cosine.
3.20|负整数幂要求底数非零。开方时先给辐角加上整周再整体除以 n，若先除再加整周只会反复得到同一个根。|Negative powers require nonzero base. Add whole turns before dividing by n. Adding them afterwards repeats a single root.
3.22|用等比和求单位根之和时，公比为第一枚本原根，n>1 才不等于 1。n=1 时唯一根是 1。|Use a primitive root as the geometric ratio. It differs from one only when n>1. The sole first root is one.
3.23|三次方程移项后是 (z−1)³=27。代入 z=4 检验常数项。另外两根实部均为 −1/2，三根之和为 3。|The cubic reduces to (z−1)³=27. Check z=4. The other roots each have real part −1/2, making the sum three.
4.1|若只做归纳步，错误等式也可能从假命题推出假命题。务必单独写明起始下标和验证。|A false statement can propagate through an implication. State and verify the starting index separately.
4.2|强归纳只能调用严格小于当前目标的规模。若允许把整数拆成 1 与它自身，归纳就会循环。|Strong induction may use only strictly smaller inputs. Splitting into one and the input itself would be circular.
4.6|每个非空子集有最小元是关键。普通整数全体按通常顺序没有最小元，不能直接套用最小反例法。|The least-element property applies to nonempty subsets. All integers in their usual order have no minimum.
4.10|尾部的单调性与有界性不同。添加有限多个首项不会破坏有界性，却可能破坏全列单调性。|A finite prefix cannot destroy boundedness but can destroy monotonicity.
4.12|练习 2.16 中交错列上下界为 ±1 且不单调，反复取正弦从 1 严格递减且大于 0，阶乘从 1 起严格增加且无上界。|In 2.16 the alternating sequence stays between ±1 without monotonicity. Iterated sine from one decreases strictly above zero. Factorials increase strictly from index one and have no upper bound.
4.16|错位相减留下的是末项的下一项。原页上方分子末下标应为 n+1。用只含一项的和可快速检验。|Cancellation leaves the term after the last. Read the final subscript at the top as n+1. Check using a one-term sum.
4.18|特征式中 b 前是负号，判别式中却是加 4b。若递推有外加项，还要另外求特解。|The characteristic polynomial subtracts b, so the discriminant adds 4b. A forcing term needs a particular solution as well.
4.20|重根时两个相同幂不是独立解，需要补上 n 倍幂。共轭根展开时系数也互为共轭，不能简单设成相等。|Identical powers are dependent for a double root. Use n times the power as a second solution. Conjugate roots require conjugate coefficients, not necessarily equal ones.
4.21|a+b=1 表示 1 是特征根。此时常数项单独求和，若重根也是 1，则通项为等差式。|When a+b=1 the characteristic polynomial has root one. Sum the constant part separately. A double root at one gives arithmetic terms.
5.2|乘积中每项都带同一个常数 c，提到积号外时要取 c 的项数次幂。拆分指标范围时上下段不应重复 k。|A common factor c in every term of a product comes out raised to the number of factors. Do not count index k in both segments.
5.5|三角求和指指标区域形状。严格上三角有 n(n−1)/2 项，带对角线则有 n(n+1)/2 项。|Triangular refers to the index region. There are n(n−1)/2 strict upper entries and n(n+1)/2 with the diagonal.
5.7|帕斯卡递推可按某个固定对象是否入选分成两类。入选时还要选 k−1 个，不入选时仍要选 k 个。|Split by whether a fixed object is chosen. Inclusion requires k−1 more choices and exclusion requires k.
5.9|当 n=0，只有零次项，奇偶项和不再相等。交替和用 i 的幂，不能直接把普通偶数项相加。|At n=0 only the constant survives and parity totals differ. Alternating sums need powers of i.
5.10|练习 2.6 的模四和在 n>0 时为 [2ⁿ+2·2⁽ⁿ⁄²⁾ cos(nπ/4−pπ/2)]/4。交替奇数项和为 2⁽ⁿ⁄²⁾ sin(nπ/4)。|For Exercise 2.6 and n>0 the mod-four sum is [2ⁿ+2·2⁽ⁿ⁄²⁾ cos(nπ/4−pπ/2)]/4. The alternating odd sum is 2⁽ⁿ⁄²⁾ sin(nπ/4).
6.2|除数不能为 0，否则 0≤r<0 不可能成立。因子大小界只对非零被除数适用。|The divisor cannot be zero because 0≤r<0 is impossible. The size bound for divisors needs a nonzero dividend.
6.4|不能断言所有素数乘积加一仍是素数。论证只要求它有素因子，这个因子不可能在原表中。|The product plus one need not be prime. It only needs a prime factor missing from the list.
6.6|证明最小正公倍数整除每个公倍数时，将后者除以前者。余数仍为公倍数，若正则违反最小性，故为零。|Divide a common multiple by the least positive one. The remainder is still a common multiple. Positivity would contradict minimality, so it vanishes.
6.8|若第一次余数就是 0，直接取除数绝对值。回代时若曾用绝对值化简输入，最后要把符号还给系数。|If the first remainder is zero, take the divisor magnitude. Restore signs to coefficients after working with absolute inputs.
6.9|若已求得一组系数 u,v，且 d=gcd(a,b)>0，则同时替换为 u+tb/d 与 v−ta/d 不改变线性组合的值。|For d=gcd(a,b)>0 change u,v to u+tb/d and v−ta/d for any integer t. The two changes cancel.
6.11|高斯引理适用于一般整数 d，关键是互素。例 2.21 中 −3×437+2×667=23 可直接检查回代。|Gauss’s lemma works for a general integer d under coprimality. Check Example 2.21 by evaluating −3×437+2×667=23.
6.13|不能用唯一分解本身证明素数整除积的性质，再反过来证明唯一分解。此处先用贝祖定理与高斯引理建立该性质。|Avoid using uniqueness to prove the prime-divisor property and then using that property for uniqueness. Establish it first through Bézout and Gauss.
`.trim().split('\n').map(line=>{let [id,...pair]=line.split('|');return [id,pair]}))
