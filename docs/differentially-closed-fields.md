# 미분적으로 닫힌 체

# 개요

**미분적으로 닫힌 체(differentially closed field)** 는 계수가 그 체에 있는 미분 다항 방정식과 부등식의 계가 어떤 확대에서 해를 가지면 그 체 안에도 해가 하나 있는 체다. 복소 유리함수체 $\mathbb C(x)$ 에서 $y'=y$ 의 해 $e^x$ 는 유리함수가 아니므로 $\mathbb C(x)$ 안에 $0$ 아닌 해가 없다. 미분적으로 닫힌 체는 이런 방정식마다 해를 하나씩은 갖춘 체이고, 다항식마다 근을 갖춘 대수적으로 닫힌 체에 대응하는 대상으로 미분방정식의 해를 한 체 안에서 다룬다[^4].

# 직관

복소 유리함수체 $\mathbb C(x)$ 에서 미분을 $d/dx$ 로 두고 $y'=y$ 를 풀어 본다. $y=p/q$ 를 서로소인 다항식의 몫이라 하면

$$
\frac{p'q-pq'}{q^2}=\frac{p}{q},\qquad p'q-pq'=pq
$$

다. 왼쪽에서 $q$ 가 $pq'$ 를 나누어야 하고 $p$ 와 $q$ 가 서로소이므로 $q$ 가 $q'$ 를 나눈다. $q'$ 의 차수가 $q$ 의 차수보다 작으므로 $q'=0$ 이고 $q$ 는 상수다.

그러면 $y$ 가 다항식 $p$ 이고 $p'=p$ 인데, 미분이 차수를 하나 낮추므로 $p=0$ 이다. $y'=y$ 는 $\mathbb C(x)$ 안에서 $0$ 말고는 해가 없다.

해를 얻으려면 $e^x$ 를 새 원소로 붙여 $\mathbb C(x)(e^x)$ 로 확대한다. 그 체에서 다시 다른 방정식, 예를 들어 $y'=y^2+x$ 의 해를 붙여야 할 수 있고, 붙일 때마다 새 방정식이 생기므로 한 번의 확대로 끝나지 않는다. 확대를 멈추는 자리는 계수가 그 안에 있는 미분 방정식이면 무엇이든 해가 이미 들어 있는 체다.

# 정의

## 미분체

**미분체(differential field)** 는 체 $K$ 와 덧셈을 보존하고 Leibniz 규칙(Leibniz rule)을 만족하는 사상 $\delta:K\to K$ 의 짝이다.

$$
\delta(a+b)=\delta a+\delta b,\qquad \delta(ab)=a\thinspace\delta b+b\thinspace\delta a
$$

$\delta a$ 를 $a'$ 로도 쓴다. $\delta a=0$ 인 원소들의 집합 $C\_K=\lbrace a\in K:a'=0\rbrace$ 은 부분체이고 **상수체(field of constants)** 라 한다. 표수 $0$ 인 미분체의 예는 직관 절의 $\mathbb C(x)$ 와 미분 $d/dx$ 이고 상수체는 $\mathbb C$ 다. $\delta(x\cdot x)=x\cdot 1+x\cdot 1=2x$ 가 Leibniz 규칙의 한 경우다.

## 미분 다항식

$K\lbrace y\rbrace=K\lbrack y,y',y'',\dots\rbrack$ 를 **미분 다항식환(ring of differential polynomials)** 이라 한다. 항 $y^{(n)}$ 을 서로 독립인 변수로 보고 만든 [다항식환](polynomial-rings.md)이며 미분은 $\delta(y^{(n)})=y^{(n+1)}$ 로 확장한다. $f\in K\lbrace y\rbrace$ 에 실제로 나타나는 가장 높은 도함수의 차수를 $f$ 의 **위수(order)** 라 한다. $K$ 의 원소, 곧 상수 다항식의 위수는 $-1$ 로 둔다[^4]. 직관 절의 $y'-y$ 는 위수 $1$, $y'-y^2-x$ 도 위수 $1$ 이고, $y$ 는 위수 $0$ 이다.

## DCF 공리

표수 $0$ 인 미분체 $K$ 가 미분적으로 닫혀 있다는 것은 $K\lbrace y\rbrace$ 의 임의의 $f,g$ 에 대해 $f$ 가 상수가 아니고(위수 $0$ 이상) $f$ 의 위수가 $g$ 의 위수보다 크며 $g\neq 0$ 이면 다음을 만족하는 $a\in K$ 가 있다는 뜻이다[^1][^4][^8]. $f$ 의 위수가 $0$ 이면 $g$ 는 $K$ 의 $0$ 아닌 원소다.

$$
f(a)=0\quad\text{이고}\quad g(a)\neq 0
$$

$g$ 는 $f$ 의 해 가운데 낮은 위수의 방정식으로 이미 잡히는 것을 배제한다. $f=y'-y$, $g=y$ 로 두면 이 조건은 $a'=a$ 이고 $a\neq 0$ 인 $a$ 를 요구한다. 직관 절의 계산으로 $\mathbb C(x)$ 에는 그런 원소가 없으므로 $\mathbb C(x)$ 는 미분적으로 닫혀 있지 않다.

이 조건들을 [1차 논리](first-order-logic.md)의 공리로 적은 것이 표수 $0$ 인 미분적으로 닫힌 체의 이론 DCF₀ (differentially closed fields of characteristic 0)이다. 표수 $0$ 미분체의 공리에, $f$ 의 위수와 차수, $g$ 의 차수 한계마다 문장 하나씩을 더한다[^5].

# 성질

## 미분 닫힘의 존재와 유일성

표수 $0$ 의 모든 미분체 $K$ 는 미분적으로 닫힌 확대를 갖는다[^6]. $K$ 를 담는 DCF₀ 의 모형 가운데, $K$ 를 담는 다른 모든 모형에 $K$ 를 고정한 채 기본 매장되는 것을 $K$ 위의 소모형(prime model)이라 한다. 이 소모형을 $K$ 의 **미분 닫힘(differential closure)** 이라 한다. 소모형의 존재는 Morley 가, 동형을 제외한 유일성은 Shelah 가 보였다[^4][^6].

증명의 요지는 다음과 같다. 닫힌 확대의 존재는 공리가 요구하는 해를 하나씩 붙이는 확대를 반복해 얻는다. 소모형의 존재와 유일성은 DCF₀ 가 완전 이론(complete theory)이고 [안정 이론](stable-theories.md)의 하나인 ω-안정(ω-stable) 이론이라는 데서 나온다.

대수적 닫힘과 달리 미분 닫힘은 극소가 아니다. $K$ 의 미분 닫힘이 자신보다 작은 미분적으로 닫힌 부분확대를 포함할 수 있다. Kolchin, Rosenlicht, Shelah 가 각각 이것을 보였다[^6].

## 한정사 소거

Blum 의 정리로 DCF₀ 는 미분환의 1차 언어에서 한정사 소거(quantifier elimination)를 갖고, 따라서 모형완전(model complete)하다[^6]. 정의 가능 집합은 미분 다항 방정식과 그 부정을 유한 번 합집합과 교집합으로 묶은 것이다.

## 상수체와 강최소성

미분적으로 닫힌 $K$ 의 상수체 $C\_K$ 는 대수적으로 닫힌 체다. 정의 가능한 부분집합이 모두 유한하거나 여유한이고 기본 확대에서도 그런 집합을 강최소(strongly minimal)라 한다. 논리식 $y'=0$ 이 정의하는 집합으로서 $C\_K$ 는 강최소이고, 그 위에 $K$ 가 주는 구조는 순수한 대수적으로 닫힌 체의 구조다.

## 삼분법

DCF₀ 의 모형 안의 강최소 집합은 기하적으로 자명하거나, 상수체로 내려가지 않는 단순 [아벨 다양체](abelian-varieties.md) $A$ 의 Manin 핵(Manin kernel) $A^\sharp$ 와 비직교(non-orthogonal)이거나, 상수체와 비직교다[^3][^7]. 이것이 이 이론에서 성립하는 [Zilber 삼분법](zilber-trichotomy.md)이다. 두 강최소 집합이 비직교라는 것은 둘 사이에 유한 대 유한으로 대응하는 정의 가능한 관계가 있다는 뜻이고, 프리기하(pregeometry)와 자명성은 Zilber 삼분법 문서에서 정의한다.

증명은 강최소 집합이 Zariski 기하(Zariski geometry)를 이룸을 보이고, Hrushovski–Zilber 의 Zariski 기하 분류를 쓴다[^6].

# 활용

- [Mordell–Lang 추측](mordell-lang.md)의 함수체 경우. Manin 은 함수체 Mordell 추측을 증명하며 아벨 다양체 $A$ 에서 벡터공간으로 가는 사상 $\mu$ 를 썼고, 그 핵이 Manin 핵 $A^\sharp$ 다[^6]. 함수체 $K$ 를 미분적으로 닫힌 체에 넣고 $A^\sharp$ 가 유한 Morley 위수의 군임을 쓴 뒤 위 삼분법을 적용하는 것이 함수체 경우 증명의 경로다.
- [미분 Galois 이론](differential-galois-theory.md). 선형 미분 방정식의 Picard–Vessiot 확대는 상수체가 늘지 않는 미분 확대이고, 그 자기동형군이 상수체 위의 선형 [대수군](algebraic-groups.md)이다. 미분 닫힘 안에서 이 확대들을 찾는다.
- 미분 방정식의 해의 초월성. [Painlevé 방정식](painleve-equations.md)에 대해 Umemura 등 일본 학파가 보인 기약성(irreducibility)이 강최소성과 같고, 이것과 삼분법을 합쳐 일반 매개변수의 Painlevé 방정식의 해집합이 기하적으로 자명함을 보인다[^7].
- 차분체(difference field)와의 대비. 미분 대신 자기동형사상을 붙인 차분체의 이론 ACFA(algebraically closed fields with an automorphism)에서도 삼분법이 성립하고, 같은 방법이 [Manin–Mumford 추측](manin-mumford-conjecture.md)의 아벨 다양체 꼬임점을 다룬다.

[^1]: L. Blum, *Generalized Algebraic Structures: A Model Theoretical Approach*, 박사학위논문, MIT (1968). 공리의 출처로 각주 8 의 자료가 인용한다.
[^3]: E. Hrushovski, Ž. Sokolović, 미출판 원고. dcf.pdf 와 scanlon.pdf 가 *Trans. Amer. Math. Soc.* 게재 예정으로 인용한다.
[^4]: Wikipedia, "Differentially closed field", https://en.wikipedia.org/wiki/Differentially_closed_field
[^5]: arXiv:2512.01866.
[^6]: D. Marker 의 미분체 모형론 장, MSRI Publications 39, https://library.slmath.org/books/Book39/files/dcf.pdf
[^7]: J. Nagloo, A. Pillay, arXiv:1112.2916, 초록, 따름정리 2.18.
[^8]: https://www.math.unm.edu/~buium/scanlon.pdf

# 연관 문서

## 선수지식

- [Zilber 삼분법](zilber-trichotomy.md)

## 더 알아보기

- [미분 Galois 이론](differential-galois-theory.md)

#logic #foundations #algebra
