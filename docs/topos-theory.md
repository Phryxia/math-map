# 토포스

# 개요

**토포스(topos)** 는 집합들의 [범주](category.md)처럼 집합론의 구성을 그 안에서 할 수 있는 범주다. 집합 $X$ 의 부분집합은 각 원소에 참 또는 거짓을 주는 특성함수 $X\to\lbrace 0,1\rbrace$ 와 하나씩 대응하는데, 공간 위에서 연속적으로 변하는 집합들의 범주에서는 참과 거짓 사이에 "어느 열린집합 위에서만 참" 같은 값이 생긴다. 토포스는 유한 [극한](limits-colimits.md), 지수 대상, 부분대상을 분류하는 대상 셋을 요구해 이런 범주에서도 집합론의 구성을 하게 하고, 그 안의 논리는 배중률이 성립하지 않을 수 있는 직관주의 논리가 된다.

# 직관

집합 $X$ 의 부분집합은 특성함수 $X \to \lbrace 0,1\rbrace$ 과 하나씩 대응한다. 한원소 집합 $1$ 에서 $\lbrace 0,1\rbrace$ 로 가는 사상 $\mathrm{true}$ 를 값 $1$ 을 주는 것으로 잡으면, 부분집합 $A \subseteq X$ 의 포함사상 $A \to X$ 와 $A \to 1$ 이 만드는 사각형이 당김이 된다. $A$ 는 특성함수가 $\mathrm{true}$ 가 되는 원소를 정확히 모은 것이고, 거꾸로 특성함수를 주면 그 당김이 부분집합이므로 대응이 양쪽으로 간다. 이 성질만 쓰면 $\lbrace 0,1\rbrace$ 이 두 원소를 가진다는 사실은 필요 없다.

다른 범주에서 같은 역할을 하는 대상을 찾으면 그 범주가 자기만의 진리값 대상을 갖는다. 위상공간 위의 [층](sheaves.md) 범주에서는 그 대상의 전역 단면이 두 개가 아니라 열린집합들의 [격자](order-lattices.md)를 이루고, 거기서 나오는 논리가 배중률을 만족하지 않는다.

# 정의

## 부분대상 분류자

범주 $\mathcal E$ 가 끝 대상(terminal object) $1$ 을 가진다고 하자. 대상 $\Omega$ 와 사상 $\mathrm{true}\colon 1 \to \Omega$ 가 **부분대상 분류자(subobject classifier)** 라는 것은, 모든 단사사상 $m\colon A \to X$ 에 대해 사상 $\chi_m\colon X \to \Omega$ 가 유일하게 있어 $A$ 가 $\chi_m$ 과 $\mathrm{true}$ 의 당김이 된다는 뜻이다. 이 조건은 다음 동형으로 쓴다.

$$
A\cong X\times_{\Omega}1
$$

여기서 $A\to X$ 는 $m$ 이고, $A\to 1$ 은 유일한 사상이다.

$\mathbf{Set}$ 에서 $\Omega=\lbrace 0,1\rbrace$ 이고 $\mathrm{true}$ 는 $1$ 을 고른다. $X=\lbrace 1,2,3\rbrace$ 의 부분집합 $A=\lbrace 1,2\rbrace$ 에서 $\chi_m$ 은 $1,2$ 를 $1$ 로, $3$ 을 $0$ 으로 보낸다.

## 초등 토포스

범주 $\mathcal E$ 가 아래 세 조건을 갖추면 **초등 토포스(elementary topos)** 라 한다.

- 유한 극한을 모두 갖는다.
- 대상 $Y$ 마다 곱 [함자](functors.md) $(-) \times Y$ 가 오른쪽 수반(right adjoint)을 갖는다. 그 값을 **지수 대상(exponential object)** $X^Y$ 라 한다.
- 부분대상 분류자를 갖는다.

집합의 범주 $\mathbf{Set}$ 에서 $\Omega = \lbrace 0,1\rbrace$ 이고 $X^Y$ 는 함수 집합이다. 작은 범주 $\mathcal C$ 에 대한 함자 범주 $\mathbf{Set}^{\mathcal C^{\mathrm{op}}}$ 와 위상공간 위의 층 범주도 토포스다.

## Grothendieck 토포스

Grothendieck 위상(Grothendieck topology)을 준 작은 범주 위의 층 범주와 동치인 토포스를 **Grothendieck 토포스** 라 한다. 위상공간 $X$ 위의 층 범주는 열린집합의 범주 위의 층 범주이므로 Grothendieck 토포스이고, $\mathbf{Set}$ 은 한 점 공간 위의 층 범주다.

# 성질

## 토포스의 닫힘 성질

공리에 쌍대극한이 없는데도 토포스는 유한 쌍대극한을 갖는다[^1]. 증명은 멱대상(power object) 함자 $P\colon\mathcal E^{\mathrm{op}}\to\mathcal E$, $X\mapsto\Omega^X$ 에서 시작한다. Paré 는 $P$ 가 모나드 함자(monadic functor)임을 보였고, 모나드 함자는 극한을 만들어 내므로 $\mathcal E$ 의 유한 극한에서 $\mathcal E^{\mathrm{op}}$ 의 유한 극한, 곧 $\mathcal E$ 의 유한 쌍대극한이 나온다.

토포스의 조각 범주(slice category) $\mathcal E/X$ 는 다시 토포스다. 부분대상 분류자는 $X$ 로 당긴 $\Omega \times X \to X$ 이고, 지수 대상은 $X$ 위에서 섬유별로 잡는다. 이 성질 덕분에 토포스 안에서 매개변수를 가진 구성을 다룰 수 있다.

모든 Grothendieck 토포스는 초등 토포스이고, 여기에 더해 임의의 쌍대극한과 생성자(generator) 집합을 갖는다.

## 내부 논리

토포스의 부분대상 격자 $\mathrm{Sub}(X)$ 는 [Heyting 대수](heyting-algebras.md)다. 교집합과 합집합은 부분대상의 극한과 쌍대극한이고, 함의는 $(-) \wedge A$ 의 오른쪽 수반으로 얻는다. 여집합에 해당하는 $\neg A = (A \Rightarrow 0)$ 이 정의되지만 $A \vee \neg A = X$ 는 일반적으로 성립하지 않는다.

배중률이 모든 대상에서 성립하는 토포스를 **불 토포스(Boolean topos)** 라 한다. $\mathbf{Set}$ 은 불 토포스이고, 위상공간 위의 층 토포스는 열린집합 격자가 Boole 대수일 때만 불 토포스다. 그래서 토포스의 내부 언어(internal language)로 쓴 증명은 [직관주의](intuitionism.md) 논리와 같은 규칙을 따른다.

## 독립성의 재구성

적절한 토포스에서는 [선택공리](axiom-of-choice.md)가 성립하지 않는다. $\mathbf{Set}$ 이 아닌 토포스를 고르면 전사사상이 갈라지지 않는 예가 나온다.

완비 [Boole 대수](boolean-algebras.md) 위의 층 토포스를 잡으면 [강제법](forcing.md)의 [Boolean 값 모형](boolean-valued-models.md)을 토포스의 말로 다시 쓸 수 있고, [연속체 가설](continuum-hypothesis.md)의 독립성 증명을 층의 구성으로 옮길 수 있다.

# 활용

- 집합론의 대안 기초를 준다. Lawvere 의 집합 범주 공리는 원소 대신 사상으로 집합론을 세우고, [구조적 집합론](structural-set-theory.md)이 그 틀이다.
- 대수기하에서 층 토포스가 공간을 대신한다. 에탈 토포스는 점집합이 없는 상황에서도 [코호몰로지](cohomology.md)를 정의하고, 그 코호몰로지가 [Galois 표현](galois-representations.md)을 만든다.
- 직관주의 논리의 의미론을 준다. [Kripke 의미론](kripke-semantics.md)은 부분순서 집합 위의 함자 범주가 토포스인 특수한 경우다.
- 프로그래밍 언어 의미론에서 토포스가 가진 [데카르트 닫힌 범주](cartesian-closed-categories.md)의 구조가 타입과 함수를 해석한다. [Curry–Howard 대응](curry-howard.md)에서 함수 타입에 대응하는 범주 구조가 지수 대상이다.

[^1]: Saunders Mac Lane and Ieke Moerdijk, *Sheaves in Geometry and Logic: A First Introduction to Topos Theory*, Springer (1992), Ch. IV. 초등 토포스의 정의, 쌍대극한의 존재, 조각 범주의 성질이 이 장에 있다.

# 연관 문서

## 선수지식

- [극한과 쌍대극한](limits-colimits.md)
- [수반](adjunctions.md)
- [층](sheaves.md)

## 더 알아보기

아직 연결한 문서가 없다.

#category_theory #logic #foundations
