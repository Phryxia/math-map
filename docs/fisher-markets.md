# Fisher 시장

# 개요

**Fisher 시장(Fisher market)** 은 돈을 가진 사는 사람들이 한 판매자의 물건들을 나눠 사는 시장이다. 우유 한 통과 빵 한 덩이를 두 사람이 사는데, A 는 $2$, B 는 $1$ 을 가졌고 A 는 우유를 빵보다 세 배 좋아하며 B 는 둘을 같게 좋아한다고 하자. 값을 어떻게 매겨야 각자 가진 돈으로 가장 좋은 것을 사면서 남는 물건도 모자라는 물건도 없는지 묻는다.

Fisher 시장은 이 값을 각자의 돈을 가중치로 한 효용의 로그 합을 최대로 하는 볼록 최적화 문제의 Lagrange 승수로 구한다.

# 직관

개요의 시장에서 두 물건의 값을 똑같이 $1.5$ 로 매긴다고 하자. A 에게 우유는 돈 $1$ 당 $3/1.5=2$, 빵은 $1/1.5$ 만큼의 만족을 주므로 A 는 가진 돈 $2$ 를 모두 우유에 써서 $4/3$ 통을 원한다. 우유는 한 통뿐이므로 값이 너무 낮다.

우유 값을 $2$, 빵 값을 $1$ 로 바꾼다. A 에게 우유는 돈 $1$ 당 $3/2$, 빵은 $1$ 이므로 여전히 우유만 사고, 돈 $2$ 로 정확히 한 통을 산다. B 에게 우유는 돈 $1$ 당 $1/2$, 빵은 $1$ 이므로 빵만 사고, 돈 $1$ 로 정확히 한 덩이를 산다.

이제 두 사람 모두 돈을 다 썼고, 각자 돈 $1$ 당 만족이 가장 큰 물건만 샀고, 물건이 남지도 모자라지도 않는다. 이런 값과 배분을 Fisher 시장의 균형이라 한다.

값 $(2,1)$ 은 다음 최적화에서도 나온다. 우유와 빵을 A 와 B 에게 나눠 A 의 만족을 $u_A$, B 의 만족을 $u_B$ 라 할 때 $2\log u_A+\log u_B$ 를 최대로 한다. 가진 돈이 로그 앞의 가중치다. 이 문제의 최적 배분은 A 에게 우유, B 에게 빵이고, 각 물건의 양 제약에 붙는 Lagrange 승수가 $2$ 와 $1$ 이다.

# 정의

## 선형 Fisher 시장

**선형 Fisher 시장(linear Fisher market)** 은 다음으로 정해진다.

- 사는 사람 $i=1,\dots,n$ 과 각자의 예산 $B_i\gt 0$
- 물건 $j=1,\dots,m$. 물건마다 나눌 수 있는 양 $1$ 이 있다
- 사는 사람 $i$ 가 물건 $j$ 한 단위에서 얻는 만족 $u_{ij}\ge 0$

사는 사람 $i$ 가 물건 $j$ 를 $x_{ij}\ge 0$ 만큼 받으면 효용은 $u_i(x_i)=\sum_j u_{ij}x_{ij}$ 다. 물건마다 적어도 한 사람이 $u_{ij}\gt 0$ 이고, 사람마다 $u_{ij}\gt 0$ 인 물건이 적어도 하나 있다고 둔다.

직관 절의 시장은 $n=m=2$, $B_A=2$, $B_B=1$ 이고, 물건 1 이 우유, 물건 2 가 빵이며 $u_{A1}=3$, $u_{A2}=1$, $u_{B1}=u_{B2}=1$ 이다.

## 시장 균형

가격 $p=(p_1,\dots,p_m)\ge 0$ 과 배분 $x=(x_{ij})$ 가 다음 두 조건을 만족하면 **시장 균형(market equilibrium)** 이라 한다.

- 사는 사람마다 $x_i$ 가 예산 $\sum_jp_jx_{ij}\le B_i$ 안에서 $u_i$ 를 최대로 한다.
- 물건마다 $\sum_ix_{ij}\le 1$ 이고, $p_j\gt 0$ 이면 $\sum_ix_{ij}=1$ 이다.

선형 효용에서 첫 조건은 $i$ 가 예산을 다 쓰고, 돈 $1$ 당 만족 $u_{ij}/p_j$ 가 가장 큰 물건만 산다는 것과 같다. 직관 절의 $p=(2,1)$ 과 A 에게 우유, B 에게 빵을 주는 배분이 시장 균형이다.

# 성질

## Eisenberg–Gale 볼록 계획

정리(Eisenberg–Gale, 1959). 다음 볼록 계획의 최적 배분 $x^\ast$ 와, 물건마다의 제약 $\sum_ix_{ij}\le 1$ 에 붙는 최적 Lagrange 승수 $p^\ast$ 는 시장 균형이다. 거꾸로 모든 시장 균형의 배분은 이 계획의 최적해다[^1].

$$
\begin{aligned}
\text{maximize}\quad&\sum_{i=1}^{n}B_i\log\Bigl(\sum_{j=1}^{m}u_{ij}x_{ij}\Bigr)\cr
\text{subject to}\quad&\sum_{i=1}^{n}x_{ij}\le 1\quad(j=1,\dots,m),\qquad x\ge 0
\end{aligned}
$$

증명의 요지. 목적함수는 오목이고 제약은 선형이므로 [Lagrange 쌍대성](lagrange-duality.md)의 KKT(Karush–Kuhn–Tucker) 조건이 최적성과 동치다. $x_{ij}$ 에 대한 정상성과 상보 여유는 다음과 같다.

$$
\frac{B_iu_{ij}}{u_i}\le p_j,\qquad x_{ij}\gt 0\implies\frac{B_iu_{ij}}{u_i}=p_j
$$

첫 식을 고쳐 쓰면 $u_{ij}/p_j\le u_i/B_i$ 이고, 등호는 $i$ 가 사는 물건에서 성립한다. 그래서 $i$ 는 돈 $1$ 당 만족이 가장 큰 물건만 산다. 등호 식에 $x_{ij}$ 를 곱해 $j$ 에 대해 더하면 $\sum_jp_jx_{ij}=B_iu_i/u_i=B_i$ 이므로 예산을 다 쓴다. 승수의 상보 여유는 $p_j\gt 0$ 인 물건이 다 팔린다는 것이다.

직관 절의 시장에서 A 에게 우유, B 에게 빵을 주면 $u_A=3$, $u_B=1$ 이고, 위 식의 좌변은 $(A,1)$ 에서 $2\cdot 3/3=2$, $(A,2)$ 에서 $2/3$, $(B,1)$ 에서 $1$, $(B,2)$ 에서 $1$ 이다. $p=(2,1)$ 로 모든 조건이 맞는다.

## 존재와 유일성

볼록 계획의 실행가능 집합은 콤팩트이고 목적함수가 $-\infty$ 가 아닌 점이 있으므로 최적해가 존재한다. 그래서 시장 균형이 존재한다.

로그는 순오목이므로 최적해들에서 효용 $(u_1,\dots,u_n)$ 은 하나로 정해진다. 그러면 $p_j=\max_iB_iu_{ij}/u_i$ 이므로 균형 가격도 하나다. 배분은 하나가 아닐 수 있다. 두 사람이 같은 두 물건을 같은 비로 좋아하면 둘이 물건을 바꿔 가져도 효용이 같다.

## 효율성

균형 배분은 **Pareto 최적(Pareto optimal)** 이다. 누구의 효용도 줄이지 않고 누군가의 효용을 늘리는 다른 배분이 없다는 뜻이다. 그런 배분이 있으면 Eisenberg–Gale 계획의 목적값이 커지므로 최적성에 어긋난다.

## 같은 예산의 공정성

예산이 모두 같으면 목적함수는 $\log\prod_iu_i$ 에 상수를 곱한 것이고, 균형 배분은 효용의 곱을 최대로 한다. 두 사람이면 결렬점이 $(0,0)$ 인 [Nash 협상 해](nash-bargaining-solution.md)의 Nash 곱이다. 이 균형을 **같은 소득의 경쟁 균형(competitive equilibrium from equal incomes, CEEI)** 이라 한다.

CEEI 의 배분은 **선망 없음(envy-free)** 이다. 모든 $i,k$ 에 대해 $u_i(x_i)\ge u_i(x_k)$ 다[^2]. $x_k$ 의 값은 $B_k=B_i$ 이하이므로 $i$ 도 그 묶음을 살 수 있었고, $i$ 는 예산 안에서 효용이 가장 큰 묶음을 골랐다.

직관 절의 효용에서 예산을 모두 $1$ 로 바꾸면 균형 가격은 $(1,1)$ 이고, A 가 우유, B 가 빵을 산다. B 에게 A 의 우유 한 통의 만족은 $1$ 로 자기 빵과 같으므로 B 는 A 를 선망하지 않는다.

## 계산

볼록 계획이므로 [내점법](interior-point-method.md)으로 근사 균형을 다항시간에 구한다. 선형 효용과 유리수 자료에서는 Devanur–Papadimitriou–Saberi–Vazirani 의 원시-쌍대 알고리즘이 정확한 균형을 다항시간에 구한다[^3].

**비례 반응 동역학(proportional response dynamics)** 에서는 사는 사람이 매 회 지난 회에 각 물건에서 얻은 만족에 비례해 다음 회의 예산을 나눈다. 물건 $j$ 의 값은 그 물건에 들어온 돈의 합 $p_j=\sum_ib_{ij}$ 이고, 갱신은 다음과 같다.

$$
b_{ij}\leftarrow B_i\frac{u_{ij}b_{ij}/p_j}{\sum_ku_{ik}b_{ik}/p_k}
$$

선형 Fisher 시장에서 이 동역학은 균형으로 수렴한다[^4].

# 활용

- 공정 분배. 수업 정원, 계산 자원, 공유 물품을 같은 가상 예산으로 나누는 CEEI 가 선망 없음과 Pareto 최적을 함께 준다.
- 통신망의 비례 공정 배분은 흐름마다의 로그 효용 합을 최대로 하는 것으로, Eisenberg–Gale 계획과 같은 꼴이다.
- 온라인 광고의 예산 조절. 광고주의 예산과 노출에서 얻는 가치로 Fisher 시장을 세우고, 비례 반응 꼴의 갱신으로 입찰액을 조절한다.
- 사는 사람이 판매자이기도 한 교환 시장(exchange market)은 Arrow–Debreu 모형(Arrow–Debreu model)이고, 그 균형이 [Walras 균형](walrasian-equilibrium.md)이다. Fisher 시장은 그 특수한 경우다.

[^1]: E. Eisenberg, D. Gale, "Consensus of subjective probabilities: the pari-mutuel method", *The Annals of Mathematical Statistics* 30 (1959), 165–168.
[^2]: H. R. Varian, "Equity, envy, and efficiency", *Journal of Economic Theory* 9 (1974), 63–91.
[^3]: N. R. Devanur, C. H. Papadimitriou, A. Saberi, V. V. Vazirani, "Market equilibrium via a primal–dual algorithm for a convex program", *Journal of the ACM* 55 (2008), Article 22.
[^4]: L. Zhang, "Proportional response dynamics in the Fisher market", *Theoretical Computer Science* 412 (2011), 2691–2698.

# 연관 문서

## 선수지식

- [Lagrange 쌍대성](lagrange-duality.md)

## 더 알아보기

- [Walras 균형](walrasian-equilibrium.md)

#optimization #algorithms
