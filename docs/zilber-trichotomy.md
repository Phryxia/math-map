# Zilber 삼분법

# 개요

**Zilber 삼분법(Zilber trichotomy)** 은 한 차원짜리 구조에서 원소가 다른 원소들로 정해지는 방식이 세 가지 꼴 가운데 하나라는 진술이다. 원소 사이에 아무 관계가 없는 집합에서는 어떤 원소도 다른 원소들로 정해지지 않고, 유리수 위의 [벡터 공간](vector-spaces.md)에서는 $v=2u-w$ 처럼 일차결합으로, [복소수](complex-numbers.md) 전체의 체에서는 $z=u^2+w$ 처럼 다항식 관계로 정해진다. Zilber 는 이 세 꼴만 있다고 추측했고, 이 추측은 일반적으로는 반례가 있지만 위상 조건을 더한 경우에는 정리로 성립해 구조 안에서 군이나 체를 찾는 데 쓴다.

# 직관

구조의 정의 가능한 부분집합이 모두 유한하거나 여유한이고, 모든 기본 확대에서도 그런 집합을 강최소 집합(strongly minimal set)이라 한다. [Morley 범주성 정리](morley-categoricity.md)의 증명에서 비가산 범주적 이론(uncountably categorical theory)의 모형은 강최소 집합 $D$ 위의 차원 하나로 정해진다. 그 차원은 모형론의 대수적 폐포(algebraic closure) $\mathrm{acl}$ 이 만든다. $\mathrm{acl}(A)$ 는 $A$ 의 원소를 매개변수로 쓰고 해가 유한 개인 논리식들의 해를 모두 모은 집합이다. 상등만 갖춘 무한집합에서는 그런 논리식의 해가 매개변수로 쓴 원소뿐이므로 $\mathrm{acl}(A)=A$ 이고, 체 $F$ 위의 무한차원 벡터공간에서는 $A$ 가 생성하는 부분공간이며, 대수적으로 닫힌 체 $K$ 에서는 소체(prime field) 위에서 $A$ 가 생성하는 체의 대수적 폐포다. 차원은 차례로 원소 개수, 선형 차원, [초월차수](transcendence-degree.md)다. 벡터공간에서 유한차원 부분공간 $U$ 와 $V$ 는 다음을 만족한다.

$$
\dim(U+V)+\dim(U\cap V)=\dim U+\dim V
$$

같은 식을 체에서 확인한다. $a,b,t$ 를 대수적으로 독립인 원소로 잡고 $s=at+b$ 라 두면 $X=\mathrm{acl}(a,b)$ 와 $Y=\mathrm{acl}(t,s)$ 는 차원이 각각 $2$ 다. $t$ 와 $s$ 가 대수적으로 독립인 것은, $s$ 가 $t$ 에 대수적이면 $at+b$ 가 $\mathrm{acl}(t)$ 에 들어 $a,b,t$ 의 독립성에 어긋나기 때문이다. 두 집합을 합쳐 폐포를 취하면 $\mathrm{acl}(a,b,t)$ 라 차원이 $3$ 이다. 교집합은 $\mathrm{acl}(\emptyset)$ 이고 차원이 $0$ 이다. 직선의 매개변수 $(a,b)$ 와 그 위의 일반점 $(t,s)$ 가 공통의 초월 원소를 갖지 않는다는 뜻이다. 그러므로 좌변이 $3$ 이고 우변이 $4$ 다. $X$ 는 직선 $y=ax+b$ 를, $Y$ 는 그 직선 위의 점 $(t,s)$ 를 정하므로 점 하나가 직선의 매개변수 두 개와 얽혀 합집합의 차원을 하나 깎는다. 상등만 갖춘 집합과 벡터공간에는 점과 곡선이 이렇게 얽히는 족이 없고, 위 등식이 성립하는 기하를 모듈러라 하고, 한 점을 고정하면 모듈러가 되는 기하를 국소 모듈러라 하면, 삼분법은 국소 모듈러가 아닌 기하가 체에서만 나온다는 진술이다.

# 정의

## 프리기하

집합 $D$ 와 연산 $\mathrm{cl}:\mathcal P(D)\to\mathcal P(D)$ 가 다음 넷을 만족하면 $(D,\mathrm{cl})$ 을 **프리기하(pregeometry)** 라 한다.

- $A\subseteq\mathrm{cl}(A)$ 이고 $\mathrm{cl}(\mathrm{cl}(A))=\mathrm{cl}(A)$ 이다.
- $A\subseteq B$ 이면 $\mathrm{cl}(A)\subseteq\mathrm{cl}(B)$ 이다.
- $b\in\mathrm{cl}(A)$ 이면 유한한 $A_0\subseteq A$ 가 있어 $b\in\mathrm{cl}(A_0)$ 이다.
- $b\in\mathrm{cl}(A\cup\lbrace c\rbrace)\setminus\mathrm{cl}(A)$ 이면 $c\in\mathrm{cl}(A\cup\lbrace b\rbrace)$ 이다.

넷째가 교환 성질(exchange property)이다. 집합 $I$ 의 어느 원소도 나머지 원소들의 폐포에 들지 않으면 $I$ 가 독립(independent)이라 하고, 교환 성질로 극대 독립집합의 크기가 하나로 정해진다. $\mathrm{cl}(X)=X$ 인 $X$ 를 닫힌집합이라 하고, 그 차원은 그 안의 극대 독립집합의 크기다. 그 크기가 **차원(dimension)** $\dim$ 이다. 강최소 집합에서는 $\mathrm{cl}=\mathrm{acl}$ 이 프리기하를 이룬다. 직관 절의 세 예에서 $\mathrm{cl}$ 은 차례로 $A\mapsto A$, 생성 부분공간, 대수적 폐포이고, 차원은 원소 개수, 선형 차원, 초월차수다.

$\mathrm{cl}(\emptyset)=\emptyset$ 이고 모든 $a$ 에서 $\mathrm{cl}(\lbrace a\rbrace)=\lbrace a\rbrace$ 이면 **기하(geometry)** 라 한다. 프리기하는 $\mathrm{cl}(\emptyset)$ 을 버리고 폐포가 같은 점들을 한 점으로 묶어 기하로 바꾼다. 벡터공간에서는 영벡터를 버리고 같은 직선 위의 벡터를 묶으므로 사영공간(projective space)이 나온다.

## 자명, 모듈러, 국소 모듈러

프리기하 $(D,\mathrm{cl})$ 에 세 조건을 둔다.

- 모든 $A$ 에서 $\mathrm{cl}(A)$ 가 $\mathrm{cl}(\emptyset)$ 과 $a\in A$ 마다의 $\mathrm{cl}(\lbrace a\rbrace)$ 의 합집합이면 **자명(trivial)** 하다.
- 유한차원 닫힌집합 $X,Y$ 마다 $\dim\mathrm{cl}(X\cup Y)+\dim(X\cap Y)=\dim X+\dim Y$ 이면 **모듈러(modular)** 다.
- 어떤 $a\in D$ 에 대해 $\mathrm{cl}\_a(A)=\mathrm{cl}(A\cup\lbrace a\rbrace)$ 가 모듈러이면 **국소 모듈러(locally modular)** 다.

자명한 기하는 모듈러이고, 모듈러 기하는 국소 모듈러다. 상등만 갖춘 집합은 자명하고, 벡터공간은 직관 절의 차원 등식대로 모듈러이며 자명하지 않다. 대수적으로 닫힌 체는 직관 절의 $X$, $Y$ 에서 등식이 깨지므로 모듈러가 아니다. 한 점 $e$ 를 고정하고 $e$ 위에서 $a,b,t$ 를 독립으로 잡아도 같은 계산이 되풀이되므로 국소 모듈러도 아니다.

## 삼분법의 진술

강최소 집합 $D$ 의 기하에 대한 다음 진술이 Zilber 삼분법이다[^7]. $D$ 의 기하는 자명하거나, 어떤 나눗셈환(division ring) 위의 아핀 기하 또는 사영 기하와 같거나, $D$ 가 대수적으로 닫힌 체를 해석(interpret)한다. 앞의 두 갈래를 합친 것이 국소 모듈러와 동치이므로, 셋째 갈래는 국소 모듈러가 아닌 경우다[^7].

# 성질

## 국소 모듈러 기하의 분류

강최소 집합의 기하가 국소 모듈러이면 자명하거나, 어떤 나눗셈환 $F$ 위의 아핀 기하 또는 사영 기하와 같다[^1][^7].

증명의 요지. 비자명한 국소 모듈러 기하에서 [군 배치 정리](group-configuration.md)로 정의 가능한 [강최소 군](strongly-minimal-groups.md) $G$ 를 얻는다. 강최소 군은 아벨군(abelian group)이다. $G$ 위의 정의 가능한 사상들에서 나눗셈환 $F$ 를 얻고, $G$ 를 $F$ 위 벡터공간으로 보면 원래 기하가 그 아핀 또는 사영 기하와 같다.

## Hrushovski 의 반례

자명하지 않고 국소 모듈러도 아니면서 무한군조차 해석하지 않는 강최소 집합이 있다[^2]. 그래서 무한 체도 해석하지 않고, 삼분법은 일반적으로 거짓이다.

구성의 요지. 언어를 삼항 관계 $R$ 하나로 두고 유한 구조 $A$ 에 사전차원(predimension)

$$
\delta(A)=\vert A\vert-\vert R^A\vert
$$

을 준다. $R^A$ 는 $A$ 에서 성립하는 $R$ 관계의 개수다. 모든 부분구조에서 $\delta\ge 0$ 인 유한 구조만 모은다. $A\subseteq M$ 이 자기충족(self-sufficient)하다는 것, 곧 $A\preceq M$ 은 $A$ 를 담는 $M$ 의 유한 부분구조의 사전차원이 $\delta(A)$ 아래로 내려가지 않는다는 뜻이다[^2]. 이런 매장에 대해 back-and-forth 를 돌려 [Fraïssé 극한](fraisse-limits.md)과 같은 방식으로 생성 구조 $M$ 을 짓는다. $M$ 에서

$$
d(A)=\min\lbrace\delta(B):A\subseteq B\subseteq M\text{ 이고 }B\text{ 는 유한}\rbrace
$$

이 프리기하의 차원이 된다. 이 생성 구조 자체는 강최소가 아니다. 극소 단순 대수 확장마다 그 서로소 실현의 개수를 함수 $\mu$ 로 제한해 구조를 묶으면(collapse) 대수적 폐포가 유한해지고 이론이 강최소가 된다[^2].

이 기하가 국소 모듈러가 아님은 다음으로 본다. 기하는 자명하지 않은데, 비자명한 국소 모듈러 기하는 [^1] 의 분류로 무한군을 준다. 그런데 이 구조의 기하는 평평하고(flat), 평평한 기하의 강최소 집합은 무한군을 해석하지 않는다[^2]. 이 구조는 CM-자명(CM-trivial)하다는 성질도 갖는다[^2].

## Zariski 기하 정리

강최소 집합이 Zariski 기하(Zariski geometry)이면 삼분법이 성립한다[^3]. 국소 모듈러가 아니면 대수적으로 닫힌 체 $K$ 가 해석되고, $D$ 에서 사영직선 $\mathbb P^1(K)$ 로 가는 유한 분기 덮개가 있다. 여기에 매우 풍부함(very ample) 조건을 더하면 $D$ 는 $K$ 위의 매끄러운 대수곡선과 동형이다[^3][^8].

Zariski 기하는 각 거듭제곱 $D^n$ 에 Noether 위상(Noetherian topology)이 주어지고, 좌표 사영(projection)과 대각집합에 대한 닫힘, 기약(irreducible) 닫힌집합의 사영에 대한 조건, 대각집합과의 교차에서 성분(component)의 차원이 하나 이상 줄지 않는다는 차원 조건을 만족하는 강최소 집합이다. 공리 목록은 [^8] 에 있다.

# 활용

- [Mordell–Lang 추측](mordell-lang.md)의 함수체 경우. Hrushovski 가 모형론으로 기하적 Mordell–Lang 추측을 모든 표수에서 증명했고, Manin 준동형의 핵을 분석하는 데 이 분류를 쓴다[^4].
- [Manin–Mumford 추측](manin-mumford-conjecture.md). Raynaud 가 증명한 이 추측에, 차분체(difference field)의 [모형론](model-theory.md)으로 다른 증명을 준다. 아벨 다양체(abelian variety)의 꼬임점(torsion point)이 아벨 부분다양체의 평행이동이 아닌 곡선과 유한 개에서만 만난다[^5].
- 미분적으로 닫힌 체. 표수 $0$ 인 [미분적으로 닫힌 체](differentially-closed-fields.md)의 이론에서 강최소 집합은 기하적으로 자명하거나, 상수체로 내려오지 않는 단순 아벨 다양체 $A$ 의 Manin 핵 $A^\sharp$ 와 비직교(non-orthogonal)하거나, 상수체와 비직교한다[^9].
- o-최소 구조의 분류. [o-최소성](o-minimality.md)을 만족하는 구조에서 대응하는 삼분법이 성립한다. 한 점 $a$ 가 자명(trivial)하거나, 그 볼록 근방에 순서 벡터공간(ordered vector space)의 구조가 유도되거나, [실폐체](real-closed-fields.md)가 유도된다[^6].

[^1]: E. Hrushovski, "Locally modular regular types", *Classification Theory* (Chicago 1985), Lecture Notes in Math. **1292**, Springer (1987), 132–164. 교재 서술은 A. Pillay, *Geometric Stability Theory*, Oxford (1996), 2장과 5장.
[^2]: E. Hrushovski, "A new strongly minimal set", *Ann. Pure Appl. Logic* **62** (1993), 147–166.
[^3]: E. Hrushovski, B. Zilber, "Zariski geometries", *J. Amer. Math. Soc.* **9** (1996), 1–56.
[^4]: E. Hrushovski, "The Mordell–Lang conjecture for function fields", *J. Amer. Math. Soc.* **9** (1996), 667–690.
[^5]: E. Hrushovski, "The Manin–Mumford conjecture and the model theory of difference fields", *Ann. Pure Appl. Logic* **112** (2001), 43–115.
[^6]: Y. Peterzil, S. Starchenko, "A trichotomy theorem for o-minimal structures", *Proc. London Math. Soc.* **77** (1998), 481–523.
[^7]: arXiv:2209.00730, 추측 1.1 과 서론.
[^8]: Wikipedia, "Zariski geometry", https://en.wikipedia.org/wiki/Zariski_geometry 와 arXiv:math/9304212, 정리 1, 정리 2.
[^9]: J. Nagloo, A. Pillay, arXiv:1112.2916, 서론.

# 연관 문서

## 선수지식

- [Morley 범주성 정리](morley-categoricity.md)

## 더 알아보기

- [군 배치 정리](group-configuration.md)
- [미분적으로 닫힌 체](differentially-closed-fields.md)
- [Mordell–Lang 추측](mordell-lang.md)

#logic #foundations #algebra
