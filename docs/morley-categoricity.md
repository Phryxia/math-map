# Morley 범주성 정리

# 개요

**Morley 범주성 정리(Morley's categoricity theorem)** 는 가산 언어의 완전 이론이 어떤 비가산 [기수](cardinality.md)에서 모형을 하나만 가지면 모든 비가산 기수에서 그렇다는 정리다. 표수 $0$ 인 대수적으로 닫힌 체는 크기를 비가산 $\kappa$ 로 정하면 동형을 빼고 하나뿐인데, 이런 유일성이 크기마다 따로 확인해야 하는 성질인지가 이 정리의 물음이다. 정리는 그런 이론의 모형이 차원 하나로 결정됨을 보여 한 크기에서의 유일성을 모든 비가산 크기로 옮긴다.

# 직관

표수 $0$ 인 대수적으로 닫힌 체(algebraically closed field)의 이론 $\mathrm{ACF}\_0$ 에서 크기 $\kappa$ 인 모형을 세어 본다. 모형 $K$ 는 소체 $\mathbb Q$ 를 포함하고, $\mathbb Q$ 위의 초월기저 $B$ 를 잡으면 $K$ 는 $\mathbb Q(B)$ 의 대수적 폐포이므로 $K$ 가 $\vert B\vert$ 하나로 정해진다. 그래서 $\vert K\vert$ 는 $\vert B\vert$ 와 $\aleph_0$ 가운데 큰 쪽이다. $\kappa$ 가 비가산이면 $\vert B\vert=\kappa$ 가 강제되어 [초월차수](transcendence-degree.md)가 $\kappa$ 로 정해지고, 크기 $\kappa$ 인 모형은 동형을 빼고 하나다.

$\kappa=\aleph_0$ 이면 초월차수가 $0,1,2,\dots,\aleph_0$ 가운데 무엇이든 되고 그 값마다 다른 모형이 나온다. 대수적 수 전체 $\overline{\mathbb Q}$, $\mathbb Q(\pi)$ 의 대수적 폐포, $\mathbb Q(\pi,e^\pi)$ 의 대수적 폐포는 모두 가산이고 초월차수가 $0$, $1$, $2$ 로 달라 서로 동형이 아니다. $\pi$ 와 $e^\pi$ 가 대수적으로 독립이라는 것은 Nesterenko 의 결과다.[^3] 가산 모형은 $\aleph_0$ 개다.

초월차수는 대수적 종속이라는 관계가 만드는 차원이고, 벡터공간의 차원도 선형 종속에서 같은 방식으로 나온다. 두 경우 모두 종속 관계가 유한 부분집합에서 결정되고 교환 성질(exchange property)을 만족한다. Morley 정리의 증명에 따르면 어떤 비가산 기수에서 모형이 유일하면 그 이론 안에는 이런 종속 관계를 갖춘 정의 가능 집합이 있고, 모형은 그 집합 위의 차원 하나로 결정된다. 비가산 크기에서는 차원의 값이 모형의 크기와 같으므로 유일성이 모든 비가산 기수로 옮겨간다.

# 정의

## 범주성

이론 $T$ 의 크기 $\kappa$ 인 모형이 동형을 빼고 하나뿐이면 $T$ 를 $\kappa$ **범주적(categorical)** 이라 한다. 모든 비가산 기수에서 범주적이면 **비가산 범주적(uncountably categorical)** 이라 한다. 직관 절의 계산으로 $\mathrm{ACF}\_0$ 는 비가산 범주적이고 $\aleph_0$ 범주적이 아니다.

## 강최소 집합

모형 $\mathcal M$ 의 정의 가능한 무한집합 $D$ 가 **최소(minimal)** 라는 것은, $\mathcal M$ 의 원소를 매개변수로 써서 정의한 $D$ 의 부분집합이 모두 유한이거나 $D$ 안에서 여유한(cofinite)이라는 뜻이다. $\mathcal M$ 의 모든 기본 확대(elementary extension)에서 $D$ 를 정의하는 논리식이 정의하는 집합이 최소이면 $D$ 를 **강최소(strongly minimal)** 라 한다.

$\mathrm{ACF}\_0$ 의 모형 $\mathbb C$ 에서 논리식 $x=x$ 가 정의하는 $\mathbb C$ 전체는 강최소다. 대수적으로 닫힌 체의 이론은 한정사 소거(quantifier elimination)를 가지므로([모형론](model-theory.md)), 한 변수 논리식이 정의하는 집합은 다항식의 영점 집합들을 합집합, 교집합, 여집합으로 엮은 것이고, 영이 아닌 다항식의 영점은 유한 개다. 이 논증은 $\mathbb C$ 의 모든 기본 확대에서도 그대로 성립한다.

강최소 집합 $D$ 위의 **대수적 폐포(algebraic closure)** 연산은 다음과 같다. $A\subseteq D$ 의 대수적 폐포 $\mathrm{acl}(A)$ 는, $A$ 의 원소로 된 매개변수 $\bar a$ 와 논리식 $\varphi(x,\bar y)$ 가 있어 $\varphi(\mathcal M,\bar a)$ 가 유한집합이고 $b$ 를 원소로 갖는 $b\in D$ 전체다.

$\mathbb C$ 에서 $\mathrm{acl}(\varnothing)=\overline{\mathbb Q}$ 이고, $\mathrm{acl}(A)$ 는 $\mathbb Q(A)$ 의 대수적 폐포다. $b=\pi^2+1$ 은 $\mathrm{acl}(\lbrace\pi\rbrace)$ 에 속하고 $\mathrm{acl}(\varnothing)$ 에 속하지 않는다. 이때 $\pi$ 는 $x^2+1-b=0$ 의 근이므로 $\pi\in\mathrm{acl}(\lbrace b\rbrace)$ 다.

부분집합 $B\subseteq D$ 의 어느 원소 $b$ 도 $\mathrm{acl}(B\setminus\lbrace b\rbrace)$ 에 속하지 않으면 $B$ 를 **독립(independent)** 이라 한다. 독립이고 $\mathrm{acl}(B)=D$ 인 $B$ 를 **기저(basis)** 라 하고, 기저의 크기를 $D$ 의 **차원(dimension)** 이라 한다. $\mathbb C$ 에서 기저는 초월기저이고 차원은 초월차수 $2^{\aleph_0}$ 이다.

## Vaughtian 쌍

$\mathcal M\prec\mathcal N$, $\mathcal M\ne\mathcal N$ 이고, $\mathcal M$ 의 원소 $\bar a$ 를 쓴 논리식 $\varphi(x,\bar a)$ 에서 $\varphi(\mathcal M,\bar a)$ 가 무한이고 $\varphi(\mathcal M,\bar a)=\varphi(\mathcal N,\bar a)$ 이면, $(\mathcal N,\mathcal M)$ 을 $\varphi$ 에 대한 **Vaughtian 쌍(Vaughtian pair)** 이라 한다. 모형을 키워도 $\varphi$ 가 정의하는 집합이 그대로인 상황이다.

한 자리 관계 기호 $U$ 하나의 언어에서 " $U$ 도 무한이고 $U$ 의 여집합도 무한이다" 를 이론으로 삼는다. $\mathcal M$ 을 정의역이 $\mathbb N$ 이고 $U$ 를 짝수 전체로 해석한 구조로 두고, 여기에 $U$ 밖의 원소만 더한 $\mathcal N$ 을 잡는다. 이 이론은 한정사 소거를 가지므로 모형끼리의 부분구조 관계가 곧 기본 부분구조 관계이고, 따라서 $\mathcal M\prec\mathcal N$ 이고 $U(\mathcal M)=U(\mathcal N)$ 이므로 Vaughtian 쌍이다. 이 이론은 $U$ 와 여집합의 크기를 따로 정할 수 있어 비가산 기수에서 범주적이 아니다.

# 성질

## Morley 정리

가산 언어의 완전 이론 $T$ 가 어떤 비가산 기수 $\kappa$ 에서 $\kappa$ 범주적이면 모든 비가산 기수에서 범주적이다.[^1]

$\mathrm{acl}$ 은 강최소 집합 위에서 교환 성질과 유한성을 만족한다. $b\in\mathrm{acl}(A\cup\lbrace c\rbrace)\setminus\mathrm{acl}(A)$ 이면 $c\in\mathrm{acl}(A\cup\lbrace b\rbrace)$ 이고, $\mathrm{acl}(A)$ 는 $A$ 의 유한 부분집합들의 $\mathrm{acl}$ 의 합집합이다. 그래서 기저가 존재하고 기저의 크기가 하나로 정해져, 정의 절의 차원이 잘 정의된다.

증명은 세 단계다.

첫째, $\kappa$ 범주적이면 $T$ 가 $\omega$ 안정($\omega$-stable)이다. [안정 이론](stable-theories.md)에서 $\omega$ 안정은 가산 매개변수 집합 위의 타입(type)이 가산 개뿐이라는 조건이다. 이 조건이 깨지면 어떤 가산 집합 위의 타입을 비가산 개 실현하는 크기 $\kappa$ 모형이 생긴다. 한편 식별 불가능한 원소열로 만든 Ehrenfeucht–Mostowski 모형(Ehrenfeucht–Mostowski model)은 가산 부분집합마다 타입을 가산 개만 실현한다. 두 모형은 동형이 아니다.[^4]

둘째, $\omega$ 안정 이론의 모든 모형에는 최소인 정의 가능 집합이 있다.[^5] Morley 위수(Morley rank)와 Morley 정도(Morley degree)로 말하면, 무한 정의 가능 집합 가운데 Morley 위수가 가장 작고 Morley 정도가 $1$ 인 것을 고르면 그것이 최소 집합이다.

셋째, $\kappa$ 범주적이면 Vaughtian 쌍이 없고, Vaughtian 쌍이 없으면 최소 집합은 모두 강최소다.[^5] Vaughtian 쌍이 있으면 첫째 단계의 $\omega$ 안정성을 써서, 크기가 $\kappa$ 이고 $\varphi$ 가 정의하는 집합은 가산인 모형을 만들 수 있다.[^4] 이 모형은 $\varphi$ 가 정의하는 집합의 크기도 $\kappa$ 인 모형과 동형이 아니므로 $\kappa$ 범주성에 어긋난다. $\kappa=\aleph_1$ 일 때는 Vaught 의 두 기수 정리(two-cardinal theorem)만으로 충분하다. 마지막으로 두 모형이 같은 매개변수 집합을 품고, 같은 강최소 논리식이 두 모형 안에 정의하는 집합의 차원이 같으면 두 집합 사이에 전단사 부분 기본 사상이 있다.[^5] Vaughtian 쌍이 없으므로 이 사상을 두 모형 사이의 동형사상으로 확장할 수 있다. 비가산 $\lambda$ 에서 그 차원은 $\lambda$ 로 강제되므로 크기 $\lambda$ 인 모형은 하나다.

## Baldwin–Lachlan 판정

Baldwin–Lachlan 정리(Baldwin–Lachlan theorem)는 무한 모형을 갖는 가산 언어의 완전 이론 $T$ 가 비가산 범주적인 것과, $T$ 가 $\omega$ 안정이고 Vaughtian 쌍이 없는 것이 같다는 정리다.[^2]

이로부터 $T$ 가 비가산 범주적이면 $T$ 의 가산 모형은 동형을 빼고 $1$ 개이거나 $\aleph_0$ 개다.[^4] 가산 모형은 강최소 집합 위의 차원으로 갈린다. $T$ 자체가 강최소인 경우에는 모형의 차원으로 나오는 값이 어떤 $d_0$ ($0\le d_0\le\aleph_0$) 이상의 기수 전부이고,[^4] 가산 모형의 차원은 $d_0$ 이상 $\aleph_0$ 이하의 값 전부다. 그래서 $d_0$ 가 유한이면 가산 모형이 $\aleph_0$ 개, $d_0=\aleph_0$ 이면 $1$ 개다. $\mathrm{ACF}\_0$ 는 $\aleph_0$ 개, 무한 집합의 이론은 $1$ 개다.

## Vaught 추측

비가산 범주적 이론의 가산 모형 개수가 $1$ 이나 $\aleph_0$ 로 정해진다는 앞 결과는, 가산 모형의 개수를 묻는 더 일반적인 물음의 특수한 경우다. 가산 언어의 완전 이론은 비동형 가산 모형을 정확히 $2$ 개 가질 수 없다는 Vaught 의 정리가 있고,[^6] Ehrenfeucht 는 가산 모형이 $3$ 개인 이론을 만들었다. 가산 모형 개수가 $\aleph_0$ 보다 크면 $2^{\aleph_0}$ 이라는 진술이 Vaught 추측(Vaught's conjecture)이다.

# 활용

- 비가산 범주적 이론의 예. 표수가 고정된 대수적으로 닫힌 체, 가산 체 위의 무한 차원 벡터공간, 나누어지는 꼬임 없는 아벨군(divisible torsion-free abelian group), 상등만 갖춘 무한 집합이 비가산 범주적이다. 넷 모두 모형이 강최소 집합 위의 차원으로 정해진다. 그 차원은 체에서는 초월차수, 벡터공간과 나누어지는 꼬임 없는 아벨군에서는 선형 차원, 무한 집합에서는 집합의 크기다.
- $\mathrm{ACF}\_p$ 의 모형 판정. 소수 $p$ 에 대해 두 대수적으로 닫힌 체는 표수와 초월차수가 같으면 동형이다. 그래서 $\mathrm{ACF}\_p$ 는 비가산 범주적이다. [Ax–Grothendieck 정리](ax-grothendieck.md)의 증명은 $\mathrm{ACF}\_p$ 와 $\mathrm{ACF}\_0$ 의 완전성과 콤팩트성 정리로 [유한체](finite-fields.md)의 대수적 폐포에서 [복소수체](complex-numbers.md)로 진술을 옮긴다.
- 안정성 스펙트럼. 안정 이론의 안정성 스펙트럼(stability spectrum)은 증명 첫 단계가 쓴 타입 개수의 기준을 가산 집합에서 모든 기수의 집합으로 넓힌 것이다.
- 강최소 집합의 조합기하. 강최소 집합 위의 대수적 폐포는 프리기하(pregeometry)를 이룬다. 자명한 기하, 벡터공간의 기하, 대수적으로 닫힌 체의 기하가 기본 예이고, 이 셋이 전부인지를 묻는 것이 [Zilber 삼분법](zilber-trichotomy.md)이다.

[^1]: M. Morley, "Categoricity in power", *Trans. Amer. Math. Soc.* **114** (1965), 514–538, DOI 10.1090/S0002-9947-1965-0175782-0. 교재 서술은 D. Marker, *Model Theory: An Introduction*, Springer (2002), ISBN 978-0-387-98760-6, 6.1절 "Uncountably Categorical Theories".
[^2]: J. T. Baldwin, A. H. Lachlan, "On strongly minimal sets", *J. Symbolic Logic* **36**(1) (1971), 79–96, DOI 10.2307/2271517.
[^3]: Yu. V. Nesterenko, "Modular functions and transcendence questions", *Sbornik: Mathematics* **187**(9) (1996), 1319–1348, DOI 10.1070/SM1996v187n09ABEH000158.
[^4]: M. Bays, 모형론 II 강의록(2019), 보조정리 12.32, 보조정리 13.9, 명제 13.10, 보조정리 14.5, 명제 14.6, https://people.maths.ox.ac.uk/bays/repos/logikII-2019/logikII-en.pdf
[^5]: Marker 6.1.11, 6.1.13, 6.1.15 를 옮긴 강의 자료, https://math.colorado.edu/~mayr/teaching/math6000spring26/mt38.pdf
[^6]: R. Vaught, "Denumerable models of complete theories", *Infinitistic Methods*, Pergamon (1961), 303–321.

# 연관 문서

## 선수지식

- [안정 이론](stable-theories.md)

## 더 알아보기

- [Zilber 삼분법](zilber-trichotomy.md)

#logic #foundations #algebra
