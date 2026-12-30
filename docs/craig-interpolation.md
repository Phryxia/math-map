# Craig 보간 정리

# 개요

**Craig 보간 정리(Craig interpolation theorem)** 는 [1차 논리](first-order-logic.md)에서 식 $\varphi$ 가 식 $\psi$ 를 함의하고 두 식이 비논리 기호를 하나 이상 함께 쓰면, 함께 쓰는 기호만으로 적은 식 $\rho$ 가 있어 $\varphi$ 가 $\rho$ 를, $\rho$ 가 $\psi$ 를 함의한다는 정리다.[^1] 가정 $\varphi$ 는 기호 $P,Q,c$ 로 적혀 있고 결론 $\psi$ 는 $Q,R$ 로 적혀 있다고 하자. $\varphi$ 에서 $\psi$ 가 나올 때 결론에 닿는 것은 $P$ 와 $c$ 에 관한 내용이 아니라 $Q$ 에 관한 내용뿐일 것 같다. 이 정리는 그 직관이 맞다는 것을 보장하고, 두 식 사이에 오가는 내용을 $Q$ 만으로 적은 식 하나로 꺼내 준다.

# 직관

명제 논리에서 $\varphi=p\land q$, $\psi=q\lor r$ 로 두면 $\varphi$ 가 참인 할당에서는 $q$ 가 참이고, $q$ 가 참이면 $\psi$ 가 참이다. 두 식이 함께 쓰는 변수는 $q$ 하나이고, $\rho=q$ 가 둘 사이에 끼어 $\varphi\models\rho$, $\rho\models\psi$ 가 된다. $p$ 와 $r$ 은 함의에 아무 역할을 하지 않는다.

1차 논리에서는 상수와 한정사가 끼어든다. 다음 두 문장을 본다.

$$
\varphi=\forall x\thinspace(P(x)\to Q(x))\land P(c),\qquad \psi=\exists x\thinspace(Q(x)\lor R(x))
$$

$\varphi$ 가 참인 구조에서 $c$ 는 $P$ 를 만족하므로 $Q(c)$ 가 참이고, 그러면 $Q$ 를 만족하는 원소가 있으므로 $\psi$ 가 참이다. 두 문장이 함께 쓰는 비논리 기호는 $Q$ 하나다. 상수 $c$ 는 $\varphi$ 에만 있으므로 $\rho$ 에 쓸 수 없고, $Q(c)$ 대신 $c$ 를 한정사로 바꾼 $\rho=\exists x\thinspace Q(x)$ 가 둘 사이에 낀다. $\rho$ 를 보면 증명이 실제로 거쳐 간 내용은 $Q$ 를 만족하는 원소가 있다는 것 하나였다.

# 정의

## 어휘

1차 논리의 식 $\varphi$ 에 나오는 관계 기호, 함수 기호, 상수 기호의 집합을 $\varphi$ 의 **어휘(vocabulary)** 라 하고 $L(\varphi)$ 로 쓴다. 논리 연결사, 한정사, 변수, 등호는 어휘에 넣지 않는다. 직관 절의 1차 논리 예에서 $L(\varphi)=\lbrace P,Q,c\rbrace$, $L(\psi)=\lbrace Q,R\rbrace$ 이다.

## 보간식

$\varphi\models\psi$ 일 때 다음 세 조건을 만족하는 식 $\rho$ 를 이 함의의 **보간식(interpolant)** 이라 한다.

1. $\varphi\models\rho$
2. $\rho\models\psi$
3. $L(\rho)\subseteq L(\varphi)\cap L(\psi)$

직관 절의 $\rho=\exists x\thinspace Q(x)$ 는 $\varphi$ 에서 $Q(c)$ 를 거쳐 나오므로 1 을, $Q$ 를 만족하는 원소가 $Q(x)\lor R(x)$ 도 만족하므로 2 를, $L(\rho)=\lbrace Q\rbrace$ 이므로 3 을 만족한다.

## 정리

1차 논리에서 $\varphi\models\psi$ 이고 $L(\varphi)\cap L(\psi)$ 가 비어 있지 않으면 보간식이 있다.[^1] William Craig 가 1957 년에 1차 논리에 대해 처음 증명했다.[^1]

# 성질

## 명제 논리의 구성적 증명

명제 논리에서는 $\varphi$ 에만 나오는 변수의 개수에 대한 귀납법으로 보간식을 직접 만든다.[^1]

$p$ 가 $\varphi$ 에 나오고 $\psi$ 에 나오지 않는 변수라 하자. $\varphi$ 의 $p$ 자리에 참을 넣은 식을 $\varphi[\top/p]$, 거짓을 넣은 식을 $\varphi[\bot/p]$ 라 쓰고 다음 식을 만든다.

$$
\varphi'=\varphi[\top/p]\lor\varphi[\bot/p]
$$

$\varphi'$ 에는 $p$ 가 없다. $\varphi$ 를 참으로 만드는 할당은 $p$ 를 참이나 거짓으로 정하므로 둘 중 한쪽 항을 참으로 만들고, 따라서 $\varphi\models\varphi'$ 다. 거꾸로 할당 $v$ 가 $\varphi[\top/p]$ 를 참으로 만들면 $v$ 에서 $p$ 만 참으로 바꾼 할당이 $\varphi$ 를 참으로 만들고, 따라서 $\psi$ 도 참으로 만든다. $\psi$ 에는 $p$ 가 없으므로 $v$ 도 $\psi$ 를 참으로 만든다. $\varphi[\bot/p]$ 쪽도 같으므로 $\varphi'\models\psi$ 다.

이렇게 $\varphi$ 에만 나오는 변수를 하나씩 없애면 남은 식은 $\psi$ 와 함께 쓰는 변수만으로 적히고, 그 식이 보간식이다. 직관 절의 예에서 $p$ 를 없애면 $(\top\land q)\lor(\bot\land q)$ 가 되고 이것은 $q$ 와 같다. 이 증명에서 보간식을 계산하는 알고리즘을 바로 얻는다.

## Lyndon 의 강화

Roger Lyndon 은 1959 년에 보간식이 기호의 부호까지 지키게 고를 수 있음을 보였고, 이 결과와 Craig 의 정리를 합쳐 Craig–Lyndon 정리(Craig–Lyndon theorem)라 부르기도 한다.[^1] 관계 기호가 짝수 번의 부정 아래 나오면 양으로, 홀수 번의 부정 아래 나오면 음으로 나온다고 한다. $\varphi\models\psi$ 의 보간식 $\rho$ 를 다음 조건까지 만족하게 고를 수 있다.

- $\rho$ 에 양으로 나오는 관계 기호는 $\varphi$ 와 $\psi$ 에 모두 양으로 나온다.
- $\rho$ 에 음으로 나오는 관계 기호는 $\varphi$ 와 $\psi$ 에 모두 음으로 나온다.

직관 절의 예에서 $Q$ 는 $\varphi$ 의 $P(x)\to Q(x)$ 와 $\psi$ 에 모두 양으로 나오고, $\rho=\exists x\thinspace Q(x)$ 에도 양으로 나온다.

## Robinson 무모순성 정리와 동치

**Robinson 무모순성 정리(Robinson's joint consistency theorem)** 는 다음 진술이다. 언어 $L\_1$ 의 무모순 이론 $T\_1$ 과 $L\_2$ 의 무모순 이론 $T\_2$ 에 대해, 공통 언어 $L\_1\cap L\_2$ 의 문장 $\sigma$ 가운데 $T\_1\models\sigma$ 이고 $T\_2\models\neg\sigma$ 인 것이 없으면 $T\_1\cup T\_2$ 도 무모순이다. 콤팩트성 정리(compactness theorem)와 부정, 논리곱이 있는 논리에서 이 정리와 Craig 보간 정리는 동치다.[^1]

보간 정리에서 Robinson 정리가 나오는 방향은 짧다. $T\_1\cup T\_2$ 가 모순이면 콤팩트성 정리로 유한 부분 $\lbrace\alpha\_1,\dots,\alpha\_k\rbrace\subseteq T\_1$ 과 $\lbrace\beta\_1,\dots,\beta\_m\rbrace\subseteq T\_2$ 가 이미 모순이다. $\alpha$ 를 $\alpha\_i$ 들의 논리곱, $\beta$ 를 $\beta\_j$ 들의 논리곱이라 하면 $\alpha\models\neg\beta$ 다. 보간식 $\rho$ 는 공통 언어의 문장이고 $T\_1\models\alpha\models\rho$, $T\_2\models\beta\models\neg\rho$ 이므로 가정에 어긋난다.

## 증명의 세 갈래

1차 논리의 보간 정리에는 성격이 다른 증명이 여럿 있다.[^1]

- [모형론](model-theory.md). Robinson 무모순성 정리를 거쳐 증명한다. 이런 증명은 보간식을 만들어 주지 않는다.
- 증명론. 논리의 [시퀀트 계산](sequent-calculus.md)에 cut 제거(cut elimination)가 되어 부분식 성질(subformula property)이 성립하면, 유도에 대한 귀납법으로 보간식을 만든다.
- 대수. 논리에 대응하는 대수의 다양체가 융합(amalgamation) 성질을 가지면 보간 정리가 나온다.

# 활용

- 보간 정리는 무모순성 증명, 모형 검사(model checking), 모듈로 나눈 명세의 증명, 모듈로 나눈 온톨로지에 쓰인다.[^1] 명제 논리에서는 성질 절의 구성적 증명이 보간식을 계산하는 알고리즘이 된다.
- 새 논리 체계의 증명 계산에서 cut 제거를 보이고 부분식 성질을 얻으면, 같은 계산 위에서 유도에 대한 귀납법으로 보간 정리를 얻는다.[^1]

[^1]: "Craig interpolation", Wikipedia, https://en.wikipedia.org/wiki/Craig_interpolation

# 연관 문서

## 선수지식

- [1차 논리](first-order-logic.md)

## 더 알아보기

- [Beth 정의가능성 정리](beth-definability-theorem.md)

#logic #foundations #theorem
