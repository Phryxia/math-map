# 영역 이론

# 개요

**영역 이론(domain theory)** 은 재귀적으로 정의된 프로그램에 의미를 주는 순서 구조를 다룬다. 계승 함수를 $\mathrm{fact}(n)=n\cdot\mathrm{fact}(n-1)$ 처럼 자기 자신으로 정의하면, 이 식은 미지의 함수가 양쪽에 있는 방정식이어서 해가 무엇인지 따로 정해야 한다. 영역 이론은 부분함수들에 정보가 더 많다는 순서를 주고, 아무것도 정의되지 않은 함수에서 시작해 식을 반복 적용한 극한을 그 프로그램의 뜻으로 삼는다.

# 직관

재귀적으로 정의된 프로그램은 자기 자신을 참조한다.

$$
\mathrm{fact}(n)=\begin{cases}1,&n=0\cr n\cdot\mathrm{fact}(n-1),&n\gt 0\end{cases}
$$

이것은 정의가 아니라 방정식이다. 미지의 것이 양쪽에 있으므로 뜻을 정하려면 해를 지정해야 하고, 해는 여럿일 수 있으며 끝나지 않는 프로그램 때문에 전체함수를 해로 요구할 수도 없다.

그래서 일부 입력에서만 정의된 부분함수를 후보로 둔다. $f\sqsubseteq g$ 를 $f$ 가 정의된 곳에서 $g$ 도 정의되고 값이 같다는 것으로 둔다. 그래프로 보면 포함관계이고 최소원은 어디서도 정의되지 않은 $\bot$ 이다. 계승의 본문을 한 번 펼치는 조작을

$$
F(f)(n)=\begin{cases}1,&n=0\cr n\cdot f(n-1),&n\gt 0\thinspace\text{이고}\thinspace f(n-1)\thinspace\text{가 정의됨}\end{cases}
$$

이고 그 밖의 $n$ 에서는 정의되지 않는다고 하면, $F(\bot)$ 은 $0$ 에서만 정의되고 $F$ 를 $k$ 번 적용한 $F^{k}(\bot)$ 은 $0$ 부터 $k-1$ 까지 정의된다. $F^2(\bot)$ 은 $0\mapsto 1$, $1\mapsto 1$ 이고 $F^4(\bot)$ 은 $3\mapsto 6$ 까지 간다. 각 단계가 이전보다 정보가 많아 사슬이 만들어지고 그 상한이 계승 함수다. 계승 함수 $f$ 는 $F(f)=f$ 를 만족하고, 이런 $f$ 를 $F$ 의 고정점(fixed point)이라 한다. 재귀의 실행이 고정점 반복이다.

고정점은 여럿일 수 있다. $\mathrm{loop}(n)=\mathrm{loop}(n)$ 은 어떤 함수든 해로 받아들이지만, 이 프로그램은 정지하지 않는 [계산](computability.md)이어서 아무 값도 나오지 않으므로 올바른 의미는 $\bot$ 이다. 최소 고정점만이 프로그램이 실제로 만들어 내는 정보에 해당하고 더 큰 고정점은 근거 없이 덧붙인 답이다. $\sqsubseteq$ 에 대한 상한 $\bigsqcup_n F^n(\bot)$, 곧 $F^n(\bot)$ 들의 그래프의 합집합이 고정점이 되려면 극한을 취하고 $F$ 를 적용하는 것과 $F$ 를 적용하고 극한을 취하는 것이 같아야 하며, 그 조건이 Scott 연속성이다.

# 정의

## 방향완비 부분순서

[부분순서집합](partial-orders.md) $D$ 의 부분집합 $A$ 가 **방향집합(directed set)** 이라는 것은 비어 있지 않고 임의의 두 원소가 $A$ 안에 상계를 갖는다는 뜻이다. 모든 방향집합이 상한을 가지면 $D$ 를 **dcpo**(directed-complete partial order), 최소원 $\bot$ 까지 있으면 **cpo**(complete partial order) 라 한다.

$\mathbb N$ 에서 $\mathbb N$ 으로 가는 부분함수 전체는 그래프의 포함으로 cpo 다. 방향집합의 그래프를 합치면 $(n,a)$ 와 $(n,b)$ 가 함께 들어도 둘을 모두 담는 원소가 집합 안에 있어 $a=b$ 이므로 합집합도 부분함수이고, 그것이 상한이다. 최소원은 어디서도 정의되지 않은 함수다. 직관 절의 $F^k(\bot)$ 들은 사슬이므로 방향집합이고 그 상한이 계승 함수다.

## Scott 연속 사상

$F\colon D\to E$ 가 단조이고 모든 방향집합 $A\subseteq D$ 에 대해

$$
F\Bigl(\bigsqcup A\Bigr)=\bigsqcup_{x\in A}F(x)
$$

이면 **Scott 연속(Scott-continuous)** 이다. 연산적으로는 출력의 유한한 부분을 알려면 입력의 유한한 부분만 보면 된다는 유한성 조건이다. 직관 절의 $F$ 는 Scott 연속이다. 방향집합 $A$ 에서 $F(\bigsqcup A)(n)$ 이 정의되는 것은 $n=0$ 이거나 어떤 $f\in A$ 가 $n-1$ 에서 정의될 때이고, 이는 어떤 $F(f)$ 가 $n$ 에서 정의되는 것과 같으며 값도 같다.

## 영역

원소 $k$ 가 어떤 방향집합의 상한 아래 있을 때마다 그 집합의 한 원소 아래 있으면 $k$ 를 **유한 근사원(compact element)** 이라 한다. 모든 원소가 자기 아래 유한 근사원들의 방향 상한이면 **대수적(algebraic)** 이라 하고, 이를 근사의 기저로 넓힌 연속적(continuous) dcpo 를 **영역(domain)** 이라 한다[^1]. 유한 근사원이 유한 시간에 관측되는 정보 조각에 해당하므로 영역은 계산 가능한 대상의 위상적 모형이 된다. 위로 닫혀 있고, 방향 상한이 안에 들면 이미 그 방향집합의 원소가 안에 드는 부분집합을 열린집합으로 삼은 것이 Scott 위상(Scott topology)이다. 여기서 열린집합이 관측 가능한 성질이고 연속사상이 Scott 연속 사상이다. 부분함수의 cpo 에서 유한 근사원은 유한 개의 입력에서만 정의된 부분함수이고, 모든 부분함수는 그런 것들의 상한이다.

# 성질

## Kleene 고정점 정리

Kleene 고정점 정리(Kleene fixed-point theorem). $D$ 가 cpo 이고 $F\colon D\to D$ 가 Scott 연속이면 $F$ 는 최소 고정점을 가지며

$$
\mathrm{lfp}(F)=\bigsqcup_{n\ge0}F^n(\bot)
$$

이다[^1]. 나아가 $F(x)\sqsubseteq x$ 인 모든 $x$ 에 대해 $\mathrm{lfp}(F)\sqsubseteq x$ 다.

*증명.* $\bot\sqsubseteq F(\bot)$ 이고 단조성으로 $F^n(\bot)$ 이 사슬이므로 상한 $x^\ast$ 이 존재한다. 연속성으로 $F(x^\ast)=\bigsqcup_n F^{n+1}(\bot)$ 이고, 이 사슬은 원래 사슬에서 $\bot$ 하나만 빠진 것이어서 상한이 같으므로 $x^\ast$ 다. 최소성은 $F(x)\sqsubseteq x$ 에서 귀납으로 $F^n(\bot)\sqsubseteq x$ 를 얻어 나온다.

## Knaster–Tarski 와의 비교

| | Knaster–Tarski | Kleene |
|---|---|---|
| 구조 | 완비격자 | cpo |
| 사상 | 단조 | Scott 연속 |
| 고정점 | 전체가 완비격자 | 최소 고정점 |
| 최소점의 서술 | $\bigwedge\lbrace x:F(x)\le x\rbrace$ | $\bigsqcup_n F^n(\bot)$ |

[Galois 연결](galois-connections.md)의 Knaster–Tarski 정리(Knaster–Tarski theorem)는 완비[격자](order-lattices.md)와 단조사상에서 고정점의 존재를 준다. Knaster–Tarski 는 구조를 더 요구하고 사상에는 덜 요구하며 결과를 위에서 서술한다. Kleene 은 아래에서 쌓아 올린다. 계산에는 아래에서 쌓는 쪽이 필요하므로 프로그램 의미론은 Kleene 을 쓴다. [추상해석](abstract-interpretation.md)의 반복도 아래에서 쌓는 같은 꼴이지만, 사상이 단조이기만 하므로 격자의 높이가 유한하거나 widening 으로 멈춘다.

## 완비격자와 cpo

완비격자는 cpo 지만 역은 아니다. 부분함수의 집합은 cpo 이되 완비격자가 아니다. 두 부분함수가 같은 입력에서 다른 값을 주면 상계가 없다.

## 연속성과 단조성

방향 상한을 보존하기만 해도 단조가 따라 나오며, 단조라고 Scott 연속은 아니다. $\mathbb N\cup\lbrace\infty\rbrace$ 에서 유한한 $n$ 을 $0$ 으로, $\infty$ 를 $1$ 로 보내는 사상은 단조이지만 사슬 $0,1,2,\dots$ 의 상한 $\infty$ 에서 값이 튄다. 무한한 입력을 다 읽고서야 첫 글자를 내놓는 계산은 없으므로 실제 프로그램이 만드는 함수는 Scott 연속이다.

## 자기 자신의 함수 공간

원소가 둘 이상인 집합 $D$ 는 Cantor 정리로 $D^D$ 와 같은 크기일 수 없다. 연속사상의 공간 $[D\to D]$ 로 바꾸면 $D\cong[D\to D]$ 인 영역이 있고, 그 해가 [Scott 의 D∞ 모형](scott-d-infinity.md)이다. 이것이 [Lambda calculus](lambda-calculus.md)의 수학적 모형이다.

## 그 밖의 성질

- 연속사상의 합성은 연속이고 cpo 의 곱과 연속사상 공간도 cpo 다. 프로그래밍 언어의 타입 구성자들이 이 [범주](category.md) 안에서 해석된다.
- 연속사상 전체를 점별 순서로 둔 cpo $[D\to D]$ 에서 고정점 연산자 $\mathrm{lfp}\colon[D\to D]\to D$ 자체가 Scott 연속이라 재귀를 언어의 일급 구성으로 넣을 수 있다.
- 반복 횟수는 유한하지 않을 수 있다. 계승에서 각 인수의 값은 유한 단계에 확정되지만 전체 고정점은 모든 유한 단계의 상한으로만 얻어진다. 순서의 높이가 유한하면 반복은 반드시 유한 단계에서 멈춘다.
- 최소 고정점은 잘 정의되지만, 임의의 재귀 프로그램과 입력을 받아 그 값이 정의되는지 판정하는 알고리즘은 [정지 문제](halting-problem.md) 때문에 없다.
- Scott 위상은 $T_0$ 이고, 서로 다른 두 원소가 $x\sqsubseteq y$ 로 비교되면 Hausdorff 가 아니다. 순서가 특수화 순서(specialization order)로 위상에서 복원되고 [분리공리](separation-axioms.md)가 약한 것이 정보 순서를 반영한다.

# 활용

## 계승의 최소 고정점

부분함수를 정의된 쌍의 집합으로 보면 순서가 포함관계다. 본문을 한 번 펼치는 $F$ 를 $\bot=\lbrace\rbrace$ 에 반복 적용하면 $F(\bot)=\lbrace(0,1)\rbrace$, $F^2(\bot)=\lbrace(0,1),(1,1)\rbrace$ 이고, $F^3(\bot)$ 은 $(2,2)$ 를, $F^4(\bot)$ 은 $(3,6)$ 을 더한다.

정의역을 유한 구간으로 자르면 유한 단계에 끝난다. 자르지 않으면 $F^k(\bot)$ 은 $k-1$ 까지만 정의된 부분함수이고 고정점은 그 상한으로만 존재한다.

$\mathrm{loop}$ 의 방정식은 모든 함수를 해로 받아들이므로 해의 집합만으로는 프로그램의 뜻이 정해지지 않는다. $\bot$ 을 고르는 것만이 이 프로그램이 아무 답도 내놓지 않는다는 사실과 맞는다.

## 프로그램 의미론과 정적 분석

- 표시적 의미론(denotational semantics).[^2] 각 구문에 영역의 원소를 대응시키고 재귀와 반복은 최소 고정점으로 해석한다. `while` 루프도 $F$ 하나로 적히므로 같은 정리가 적용된다.
- 추상해석. 정적 분석은 추상 영역 위 단조 사상의 최소 고정점을 구하는 일이며, 영역의 높이가 무한하면 widening(확대 연산)으로 반복을 멈추고, 최소 고정점 대신 그 위의 고정점 근사를 얻는다.
- 양상논리와 $\mu$ 계산. 최소·최대 고정점 연산자를 갖는 논리의 의미론은 Knaster–Tarski 정리로 주어지고, 유한 모형에서는 반복이 유한 단계에 멈추므로 모형 검사 알고리즘이 고정점 반복이다.
- 재귀적 자료형. 리스트나 트리처럼 자기참조적으로 정의된 타입도 영역 방정식의 해로 구성된다.

[^1]: S. Abramsky, A. Jung, *Domain Theory*, Handbook of Logic in Computer Science, vol. 3, Oxford University Press (1994), 1–168, ISBN 978-0-19-853762-5. dcpo, 연속영역, 고정점 정리(정리 2.1.19)의 표준 정리본. 최소원을 가진 dcpo 를 pointed dcpo 라 부른다.

[^2]: G. Winskel, *The Formal Semantics of Programming Languages*, MIT Press (1993), ISBN 978-0-262-23169-5, 5 장과 8 장. 최소 고정점으로 재귀와 `while` 을 해석하는 절차.

# 연관 문서

## 선수지식

- [Galois 연결](galois-connections.md)
- [계산 가능성](computability.md)

## 더 알아보기

- [최단경로](shortest-paths.md)
- [Scott 의 D∞ 모형](scott-d-infinity.md)

#order_theory #computation #logic
