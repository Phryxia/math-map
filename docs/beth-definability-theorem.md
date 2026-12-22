# Beth 정의가능성 정리

# 개요

**Beth 정의가능성 정리(Beth definability theorem)** 는 [1차 논리](first-order-logic.md)에서 이론이 어떤 기호의 뜻을 하나로 못박으면, 그 기호를 다른 기호만으로 적은 식으로 바꿔 쓸 수 있다는 정리다[^1][^2]. 군의 공리를 곱셈 $\cdot$ 과 항등원을 가리키는 술어 $E$ 로 적으면, 집합과 곱셈이 정해지면 $E$ 를 만족할 수 있는 원소는 항등원 하나뿐이다. 이 정리는 그런 경우에 $E(x)\leftrightarrow\forall y\thinspace(x\cdot y=y)$ 처럼 $E$ 를 곱셈만으로 정의하는 식이 언제나 있다고 말한다.

공리 체계를 만들 때 새 기호가 정말 새것인지, 이미 있는 기호로 정의되는 것인지 가르는 데 쓴다. 뜻이 하나로 정해지는지는 모형을 보고 판정하고, 정의하는 식이 있는지는 문장을 보고 판정한다. 이 정리에 따르면 1차 논리에서는 두 판정이 언제나 같은 답을 낸다.

# 직관

군의 언어 $\lbrace\cdot\rbrace$ 에 한 자리 술어 $E$ 를 더하고 이론 $T$ 를 다음 문장들로 둔다.

- 곱셈의 결합법칙.
- $E$ 를 만족하는 원소가 꼭 하나 있다.
- $E(e)$ 이면 모든 $y$ 에서 $e\cdot y=y\cdot e=y$ 이다.
- $E(e)$ 이면 모든 $x$ 에 $x\cdot z=z\cdot x=e$ 인 $z$ 가 있다.

여기서 따질 것은 $E$ 를 만족하는 원소의 개수가 아니라, 곱셈을 정했을 때 $E$ 를 해석하는 방법이 몇 가지냐다. 집합 $G$ 와 곱셈을 고정하면 셋째 공리 때문에 $E$ 는 항등원에서만 참이어야 하고, 곱셈의 항등원은 하나뿐이다. 항등원이 둘이면 $e=e\cdot e'=e'$ 이기 때문이다. 그래서 $T$ 를 참으로 만드는 $E$ 의 해석은 많아야 하나다. $E$ 의 해석이 이렇게 나머지 기호의 해석으로 정해질 때 $E$ 가 암묵적으로 정의된다고 한다.

$T$ 안에서 $E$ 는 곱셈만 쓰는 식 $\forall y\thinspace(x\cdot y=y)$ 와 같다. $E(x)$ 이면 이 식이 공리에서 바로 나오고, 거꾸로 $x\cdot y=y$ 가 모든 $y$ 에서 성립하면 $y=e$ 를 넣어 $x\cdot e=e$ 이고 $x\cdot e=x$ 이므로 $x=e$ 다. $E$ 를 이렇게 다른 기호만으로 바꿔 쓰는 식이 있을 때 $E$ 가 명시적으로 정의된다고 한다. Beth 정리는 암묵적 정의가 언제나 명시적 정의를 준다고 말한다.

# 정의

$\tau$ 를 1차 논리의 어휘, $P$ 를 $\tau$ 의 $n$ 자리 관계 기호, $T$ 를 $\tau$ 문장들의 이론이라 하자. $\tau\setminus\lbrace P\rbrace$ 를 $\tau^-$ 로 쓴다.

- $\tau^-$ 구조 $\mathcal A$ 마다 $(\mathcal A,P^{\mathcal A})\models T$ 가 되는 관계 $P^{\mathcal A}$ 가 많아야 하나이면 $P$ 가 $T$ 에서 **암묵적으로 정의된다(implicitly definable)** 고 한다[^2].
- $P$ 가 나오지 않는 $\tau$ 식 $\varphi(x_1,\dots,x_n)$ 가 있어 다음 문장이 $T$ 의 정리이면 $P$ 가 $T$ 에서 **명시적으로 정의된다(explicitly definable)** 고 한다[^2].

$$
\forall x_1\cdots\forall x_n\thinspace\bigl(P(x_1,\dots,x_n)\leftrightarrow\varphi(x_1,\dots,x_n)\bigr)
$$

직관 절에서 $\tau=\lbrace\cdot,E\rbrace$, $\tau^-=\lbrace\cdot\rbrace$ 이고, $E$ 는 암묵적으로도 명시적으로도 정의된다. 명시적 정의는 늘 암묵적 정의다. 두 해석이 모두 $T$ 를 만족하면 둘 다 같은 $\tau^-$ 식 $\varphi$ 로 정해지기 때문이다.

Beth 정의가능성 정리에 따르면 1차 논리에서는 그 역도 성립한다. $P$ 가 $T$ 에서 암묵적으로 정의되면 명시적으로 정의된다. E. W. Beth 가 1953 년에 발표했다[^1][^2].

# 성질

## Craig 보간 정리에 의한 증명

[Craig 보간 정리](craig-interpolation.md)가 성립하는 논리에서는 Beth 정리가 성립한다[^2]. 1차 논리의 경우를 보인다.

$P$ 를 새 기호 $P'$ 로 바꾼 이론을 $T'$ 라 하고, 새 상수 $c_1,\dots,c_n$ 을 둔다. 보간 정리는 문장 사이의 함의에 쓰므로, 자유변수 자리에 상수를 넣어 식을 문장으로 만든다. 암묵적 정의에서 $T\cup T'$ 의 모형에서는 $P$ 와 $P'$ 가 같은 관계이므로 다음 함의가 성립한다.

$$
T\cup T'\models P(c_1,\dots,c_n)\to P'(c_1,\dots,c_n)
$$

보간 정리는 문장 하나에서 문장 하나로 가는 함의에 쓰는데 $T$ 는 문장이 무한히 많을 수 있다. 그래서 콤팩트성 정리로 $T$ 의 유한 부분의 연언 $\theta$ 를 잡아 $\theta\land P(\bar c)\models\theta'\to P'(\bar c)$ 로 쓸 수 있다. $\theta'$ 는 $\theta$ 의 $P$ 를 $P'$ 로 바꾼 것이다. 왼쪽과 오른쪽이 함께 쓰는 어휘는 $\tau^-$ 와 $\bar c$ 뿐이므로 보간식 $\chi(\bar c)$ 가 있어 다음 두 함의가 성립한다.

$$
\theta\land P(\bar c)\models\chi(\bar c),\qquad\chi(\bar c)\models\theta'\to P'(\bar c)
$$

둘째 함의에서 $P'$ 를 $P$ 로 되돌리면 $\theta\models\chi(\bar c)\to P(\bar c)$ 이고, 첫째에서 $\theta\models P(\bar c)\to\chi(\bar c)$ 다. 상수 $\bar c$ 는 이론에 나오지 않으므로 변수로 바꿔 전칭을 붙이면, $\chi(\bar x)$ 가 $P$ 의 명시적 정의다.

## 보간과의 차이

Craig 보간 정리는 Beth 정리를 함의하지만 거꾸로는 성립하지 않는다[^2]. 그래서 어떤 논리에서 보간이 실패해도 정의가능성은 성립할 수 있다.

## 성립하지 않는 경우

유한 구조로 제한하면 1차 논리에서도 이 정리가 성립하지 않는다[^1][^2]. 모든 유한 모형 쌍에서 $\tau^-$ 부분이 같으면 $P$ 가 같아도, $T$ 안에서 $P$ 와 동치인 $\tau^-$ 식이 없을 수 있다. 위의 증명은 콤팩트성 정리를 쓰는데, 유한 구조로 제한하면 콤팩트성 정리가 성립하지 않는다.

1차 논리 밖에서는 직관주의 술어 논리, 가산 무한 연언을 허락하는 논리 $\mathcal L_{\omega_1\omega}$ 가 Beth 정리를 만족한다[^2]. 약한 2차 논리, "무한히 많다" 한정사를 더한 1차 논리처럼 자기 구문을 서술할 수 있는 논리에서는 성립하지 않는다[^2].

# 활용

- 기호의 정의가능성 판정. 새 기호가 기존 기호로 정의되지 않음을 보이려면, 기존 기호의 해석은 같고 새 기호의 해석만 다른 모형 둘을 찾으면 된다. 명시적 정의는 암묵적 정의이므로 이런 두 모형이 있으면 명시적 정의가 없다. 거꾸로 명시적 정의가 없으면 Beth 정리에 따라 암묵적 정의도 없으므로 이런 두 모형이 반드시 있다. 그래서 이 방법은 정의할 수 없음을 보이는 완전한 방법이다. Beth 의 1953 년 논문 제목 "On Padoa's Method in the Theory of Definition" 이 이 방법을 가리킨다[^1].
- [모형론](model-theory.md). 이론의 모형마다 정해지는 관계가 실제로 식으로 정의되는지 묻는 문제를 모형을 비교하는 문제로 바꾼다.

[^1]: "Beth definability", Wikipedia, https://en.wikipedia.org/wiki/Beth_definability. 암묵적 정의와 명시적 정의, 1차 논리에서 두 정의가 같다는 정리, E. W. Beth 의 1953 년 논문 "On Padoa's Method in the Theory of Definition", 유한 모형에서 성립하지 않음을 다룬다.
[^2]: "Beth definability theorem", Encyclopedia of Mathematics, https://encyclopediaofmath.org/wiki/Beth_definability_theorem. 명시적 정의와 암묵적 정의의 정의, Beth 성질, Craig 보간 성질이 Beth 성질을 함의하고 그 역은 성립하지 않음, 직관주의 술어 논리와 가산 무한 연언 논리, 유한 구조로 제한한 논리와 자기 구문을 서술하는 논리의 반례를 다룬다.

# 연관 문서

## 선수지식

- [Craig 보간 정리](craig-interpolation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #foundations
