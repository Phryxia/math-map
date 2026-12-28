# 유일게임 추측과 2-to-2 정리

# 개요

**유일게임 추측(unique games conjecture)** 은 간선마다 "한쪽 끝의 라벨이 정해지면 다른 쪽 끝의 라벨이 하나로 정해진다" 는 조건이 붙은 그래프에서, 조건을 거의 전부 만족시킬 수 있는 경우와 거의 만족시킬 수 없는 경우를 가르는 것이 어렵다는 추측이다. 삼각형의 세 꼭짓점에 $0,1,2$ 가운데 하나씩 라벨을 붙이고 간선마다 " $b=a+1\bmod 3$" 같은 조건을 달면, 모든 조건을 만족시키는 라벨이 있을 때는 한 꼭짓점에서 시작해 차례로 정하면 찾아진다. 조건 몇 개가 어긋나 대부분만 만족시킬 수 있을 때는 차례로 정하는 방법이 첫 어긋난 간선에서 틀린 값을 퍼뜨린다. 유일게임 추측은 꼭짓점과 라벨이 많을 때 이 두 경우를 가르는 것이 $\mathrm{NP}$ 난해라는 추측이고[^1], 추측이 참이면 [최대 절단](max-cut.md)을 비롯한 여러 문제의 최적 근사비가 정해진다.

# 직관

개요의 삼각형 라벨 붙이기를 일반화한다. 라벨의 집합을 $[k]=\lbrace 1,\dots,k\rbrace$ 로 둔다. 변수 $u,v$ 를 잇는 각 간선에 순열 $\pi_{uv}\colon[k]\to[k]$ 가 붙고, 반대 방향의 순열은 그 역 $\pi_{vu}=\pi_{uv}^{-1}$ 이다. 제약은

$$
x_v=\pi_{uv}(x_u)
$$

다. 한쪽 변수의 값이 정해지면 다른 쪽이 유일하게 결정되므로, 제약을 전부 만족하는 배정이 있는 사례는 연결성분마다 값 하나를 정해 전파하면 다항시간에 풀린다.

어려움은 거의 만족 가능한 경우에 나타난다. 제약의 99% 를 만족하는 배정이 있을 때 전파는 어딘가에서 모순에 부딪히는데, 모순을 만드는 간선이 만족되지 않는 1% 가운데 어느 것인지 국소적으로 판정할 방법이 없다. 그런 배정을 찾는 일, 나아가 제약의 1% 라도 만족하는 배정을 찾는 일이 난해하다는 것이 추측이다.

# 정의

## 유일게임

사례는 $(G=(V,E),[k],\lbrace\pi_e\rbrace\_{e\in E})$ 로 주어진다. $\pi_{uv}$ 는 $[k]$ 의 순열이고, 배정 $x\colon V\to[k]$ 의 값은 $x_v=\pi_{uv}(x_u)$ 를 만족하는 간선의 비율이다. 최댓값을 $\mathrm{opt}(I)$ 라 한다.

개요의 삼각형에서 $k=3$ 이고 간선 $12$, $23$, $31$ 의 제약이 모두 $x_v=x_u+1\bmod 3$ 이면, 한 바퀴 돌 때 라벨이 $3\equiv 0$ 만큼 바뀌므로 $x=(0,1,2)$ 가 모든 제약을 만족해 $\mathrm{opt}=1$ 이다. 간선 $31$ 의 제약만 $x_1=x_3+2\bmod 3$ 으로 바꾸면 한 바퀴에 $1+1+2\equiv 1$ 만큼 바뀌어 세 제약을 함께 만족할 수 없고, 둘은 만족되므로 $\mathrm{opt}=2/3$ 이다.

## 추측의 진술

유일게임 추측(unique games conjecture, UGC)은 모든 $\varepsilon\gt 0$ 에 대해 $k=k(\varepsilon)$ 이 존재해, 라벨 크기 $k$ 의 유일게임 사례에서 $\mathrm{opt}\ge1-\varepsilon$ 인 경우와 $\mathrm{opt}\le\varepsilon$ 인 경우를 구별하는 문제가 NP(nondeterministic polynomial time) 난해라는 추측이다. 완전성을 $1$ 이 아니라 $1-\varepsilon$ 으로 둔다. 완전성 $1$ 인 경우는 전파로 다항시간에 풀린다.

## 2-to-2 게임

제약이 순열이 아니라 각 값이 정확히 두 값에 대응하는 2-to-2 사상인 게임이다. 2-to-2 정리(2-to-2 theorem)는 2-to-2 게임에서 값이 $1-\varepsilon$ 이상인 경우와 $\varepsilon$ 이하인 경우를 가르는 것이 NP 난해라는 정리다. 이 정리의 증명은 Grassmann 그래프의 의사난수 집합이 거의 완전하게 확장된다는 결과로 완성되었다[^1].

이로부터 유일게임에서 값이 $1/2-\varepsilon$ 이상인 경우와 $\varepsilon$ 이하인 경우를 가르는 것이 NP 난해하다. 완전성이 $1$ 에 가깝지 않으므로 UGC 를 주지는 않지만, 조건 없는 새 난해성 결과들이 나왔다. 정점 덮개를 $\sqrt2-\varepsilon$ 보다 잘 근사하는 것이 $\mathrm{NP}$ 난해라는 결과가 대표적이다.

증명은 [Grassmann 그래프](grassmann-graphs.md)의 확장성 분석을 쓴다. 작은 집합에서 확장성이 깨지는 방식을 완전히 분류하는 조합 정리(Grassmann 그래프 추측)가 필요했고, 이 조합 정리를 증명해 2-to-2 정리가 완성되었다[^1].

# 성질

## 최대 절단의 간극

[PCP 정리](pcp-theorem.md)(probabilistically checkable proof)는 어떤 문제를 특정 비율보다 잘 근사하는 것이 $\mathrm{NP}$ 난해임을 보인다. 그 한계선과 [반정부호 계획법](semidefinite-programming.md)이 주는 알고리즘의 성능 사이에는 대체로 간극이 남고, 최대 절단(maximum cut) 문제가 대표적이다.

| 방향 | 값 |
|---|---|
| Goemans–Williamson 알고리즘이 보장하는 근사비 | $\alpha_{\mathrm{GW}}\approx0.87856$ |
| PCP 로 증명된 난해성 한계 | $16/17\approx0.94118$ |

UGC 가 참이면 이 간극이 $\alpha_{\mathrm{GW}}$ 에서 닫힌다. 이 결론을 끌어내는 데는 아래의 Majority is Stablest 정리가 쓰인다.

## 2 항 제약에서의 위치

PCP 정리의 표준 형태는 3 항 제약(3SAT 류)에서 강력하고 2 항 제약에서는 약한데, 최대 절단과 정점 덮개와 최대 $k$ 절단처럼 중요한 문제들이 2 항이다. 유일게임은 2 항 제약이면서 $\mathrm{NP}$ 난해일 수 있는 가장 단순한 후보다.

## UGC 의 따름결과

- **최대 절단.** 최적 근사비가 $\alpha_{\mathrm{GW}}$ 다. GW 알고리즘이 최적이다.
- **[정점 덮개](vertex-cover.md).** $2-\varepsilon$ 근사가 난해. 자명한 $2$ 근사가 최적이다.
- **모든 CSP.** [Raghavendra 정리](raghavendra-theorem.md)로 임의의 [제약 만족 문제](constraint-satisfaction-problems.md)(constraint satisfaction problem, CSP)에서 기본 반정부호 계획법(semidefinite programming, SDP) 완화의 적분 간극과 근사 난해성 한계가 일치한다. 문제마다 알고리즘을 새로 설계할 이유가 없어진다.

마지막 항목에서 하나의 추측이 무한히 많은 문제의 최적 알고리즘을 한꺼번에 결정한다.

## Majority is Stablest

최대 절단의 최적성으로 가는 길은 해석적이다. 초입방체 $\lbrace-1,1\rbrace^n$ 위 함수 $f$ 의 **잡음 안정성**은

$$
\mathrm{Stab}\_\rho(f)=\mathbb E\bigl[f(x)f(y)\bigr],\qquad y\ \text{는}\ x\ \text{의 각 좌표를 확률}\ \tfrac{1-\rho}{2}\ \text{로 뒤집은 것}
$$

이다.

**정리 (Mossel–O'Donnell–Oleszkiewicz).** $0\lt\rho\lt 1$ 이고 $f\colon\lbrace-1,1\rbrace^n\to\lbrack-1,1\rbrack$ 의 평균이 $0$ 이라 하자. 이런 함수 가운데 잡음 안정성이 가장 큰 것은 좌표 하나에만 의존하는 독재자 함수 $f(x)=x_i$ 다. 모든 좌표의 영향력이 $\tau$ 이하이면 다음이 성립하고, 다수결 함수가 $n\to\infty$ 에서 이 한계에 다가간다[^1].

$$
\mathrm{Stab}\_\rho(f)\le\tfrac2\pi\arcsin\rho+o\_\tau(1)
$$

좌표 $i$ 의 영향력은 $x$ 의 $i$ 번째 좌표만 뒤집었을 때 $f$ 의 값이 바뀔 확률이다. 최대 절단에 쓰는 $\rho\lt 0$ 에서는 부등호의 방향이 바뀐다.

증명은 [다항식의 불변 원리](invariance-principle-polynomials.md)로 문제를 Gauss 공간으로 옮기고 Borell 의 등주정리(Borell's isoperimetric theorem)를 쓴다.

이 정리로 UGC 에서 근사 난해성이 유도된다. 유일게임 사례에서 정점마다 함수를 하나씩 두고 절단 문제로 옮기면 좋은 배정의 존재가 독재자 함수의 존재로, 나쁜 배정뿐인 상황이 영향력이 작은 함수만 있는 상황으로 바뀌고, 두 경우의 절단 값의 비율이 $\alpha_{\mathrm{GW}}$ 가 된다.

## 근사비 αGW 의 계산

GW(Goemans–Williamson) 알고리즘은 절단 문제를 단위구 위 벡터 배치로 완화하고 무작위 초평면으로 자른다. 두 벡터의 각이 $\theta$ 면 잘릴 확률이 $\theta/\pi$ 인 반면 SDP 목적값 기여는 $(1-\cos\theta)/2$ 이고, 비율의 최솟값이 근사비다.

$$
\alpha_{\mathrm{GW}}=\min_{0\lt \theta\le\pi}\frac{\theta/\pi}{(1-\cos\theta)/2}=0.878567\ldots
$$

최솟값은 $\theta^\ast=133.564^\circ$ 에서 나온다. 난해성 증명에서 잡음 매개변수를 $\rho=\cos\theta^\ast\approx-0.689$ 로 두면 두 절단 값의 비율이 $\alpha_{\mathrm{GW}}$ 가 되어, 알고리즘이 가장 손해를 보는 각과 난해성 구성의 각이 같다.

## 반대 방향의 증거

값이 $1-\varepsilon$ 이상인 유일게임 사례에서 제약의 일정 비율 이상을 만족하는 배정을, $n$ 의 지수가 $\varepsilon$ 과 함께 작아지는 준지수 시간에 찾는 알고리즘이 있다[^1]. UGC 를 반증하지는 않지만, UGC 가 참이라면 그 난해성이 $3\mathrm{SAT}$ 같은 문제보다 약한 형태여야 한다는 제약을 준다.

Sum-of-Squares 위계도 반증 경로로 검토되었다. 낮은 차수의 SoS 완화가 유일게임의 알려진 어려운 사례들을 푼다는 결과가 여럿 있다.

## 소집합 확장 추측과의 관계

UGC 는 **소집합 확장 추측**(small set expansion hypothesis, SSEH)에서 따라온다[^2]. 그래프의 작은 집합들이 모두 잘 확장되는지 판정하는 문제의 난해성이며 더 조합적이다. 각주의 논문이 보인 함의는 소집합 확장 추측에서 UGC 로 가는 방향이다[^2].

# 활용

## 알고리즘 설계의 지침

UGC 아래에서 CSP 를 근사하는 최선의 절차는 기본 SDP 완화를 세우고 반올림하는 것이며, 그보다 나은 근사는 불가능하다.

## 해석과 조합의 도구

UGC 의 따름결과를 증명하는 데는 초입방체 위 Fourier 전개, [초축약성](hypercontractivity.md) 부등식, 불변 원리를 쓰고, 소집합 확장 추측 쪽에서는 [Expander 그래프](expander-graphs.md)의 스펙트럼 기법을 함께 쓴다.

## 무조건적 결과들

2-to-2 정리 이후 UGC 를 가정하지 않고 얻어진 난해성 결과가 여럿 있다. 정점 덮개의 $\sqrt2-\varepsilon$ 난해성과 특정 유일게임 사례에 대한 부분적 난해성이 그렇다.

[^1]: S. Khot, *On the power of unique 2-prover 1-round games*, STOC (2002), 767–775. Majority is Stablest 는 E. Mossel, R. O'Donnell, K. Oleszkiewicz, Ann. of Math. **171** (2010). 통일 정리는 P. Raghavendra, *Optimal algorithms and inapproximability results for every CSP?*, STOC (2008). 2-to-2 정리는 S. Khot, D. Minzer, M. Safra, *Pseudorandom sets in Grassmann graph have near-perfect expansion*, FOCS (2018). 준지수 알고리즘은 S. Arora, B. Barak, D. Steurer, FOCS (2010).
[^2]: P. Raghavendra, D. Steurer, "Graph expansion and the Unique Games Conjecture", STOC (2010), 755–764. 소집합 확장 추측을 제기하고 그것이 UGC 를 함의함을 보인다.

# 연관 문서

## 선수지식

- [PCP 정리](pcp-theorem.md)
- [반정부호 계획법](semidefinite-programming.md)
- [부울 함수의 Fourier 해석](boolean-fourier.md)

## 더 알아보기

- [Raghavendra 정리](raghavendra-theorem.md)

#complexity #algorithms #optimization
