# Witt 환

# 개요

**Witt 환(Witt ring)** 은 한 체 위의 이차형식들을 더하고 곱할 수 있게 모아, 차원이 다른 형식까지 한 환 안에서 비교하게 만든 것이다. $\mathbb R$ 위의 [이차형식](quadratic-forms.md)은 양수 계수의 개수 $r$ 과 음수 계수의 개수 $s$ 로 분류되고 두 형식을 더하면 $(r,s)$ 가 더해지는데, $x^2-y^2$ 처럼 $r=s$ 인 형식을 $0$ 으로 보면 남는 것은 $r-s$ 하나뿐이다. Witt 환 $W(K)$ 는 이렇게 쌍곡형식을 $0$ 으로 보고 직교합을 덧셈, [텐서곱](tensor-products.md)을 곱셈으로 둔 환이고, $W(\mathbb R)$ 은 $r-s$ 로 정해지는 $\mathbb Z$ 다.

# 직관

$\mathbb R$ 위의 비퇴화 이차형식은 대각화한 뒤의 양수 개수 $r$ 과 음수 개수 $s$ 로 분류된다. 두 형식을 변수를 따로 두고 더하면 $(r,s)$ 가 더해지므로 분류에 덧셈이 있다. 차원이 다른 두 형식은 이 덧셈으로 묶이지 않는다.

$x^2-y^2$ 을 더해 본다. 부호수는 $(r+1,s+1)$ 이 되어 양쪽이 함께 늘고 차 $r-s$ 는 그대로다. 이 형식을 몇 번 더하든 $r-s$ 가 바뀌지 않으니, $r-s$ 만 보면 차원이 다른 형식도 한 수로 비교된다.

일반 체에서 $x^2-y^2$ 에 해당하는 것이 쌍곡평면이다. 형식 하나에서 쌍곡평면을 떼어낸 나머지가 떼는 방법에 상관없이 같다는 것이 Witt 의 소거 정리이고, 따라서 모든 형식이 쌍곡평면을 포함하지 않는 형식 하나와 쌍곡평면 여럿의 합으로 유일하게 쪼개진다.

쌍곡평면 쪽을 버리고 남은 부분만 기억한다. 두 형식을 더한 뒤 다시 쌍곡평면을 버리는 연산이 닫혀 있고, 텐서곱이 곱셈이 된다. $K=\mathbb R$ 이면 남는 것이 $r-s$ 하나이고 이 환은 $\mathbb Z$ 다.

# 정의

$\mathrm{char}\thinspace K\ne2$ 라 한다. 대각형식 $a_1x_1^2+\cdots+a_nx_n^2$ 을 $\langle a_1,\dots,a_n\rangle$ 으로 적고, 직교합을 $\perp$ 로 적는다.

## 쌍곡평면과 비등방 형식

$\mathbb H=\langle 1,-1\rangle$ 을 **쌍곡평면(hyperbolic plane)** 이라 한다. $q(x)=0$ 인 $x\ne0$ 이 없는 형식을 **비등방(anisotropic)** 이라 한다.

$\mathbb H$ 는 $x^2-y^2=0$ 인 $x=y=1$ 이 있으므로 비등방이 아니다. $\mathbb R$ 위의 $\langle 1,1\rangle$ 은 $x^2+y^2=0$ 의 해가 $0$ 뿐이므로 비등방이다. $\mathbb C$ 위에서는 $x=1$, $y=i$ 가 $x^2+y^2=0$ 의 해이므로 $\langle 1,1\rangle$ 이 비등방이 아니다.

## Witt 환

성질 절의 Witt 분해가 주는 비등방 부분을 $q_{\mathrm{an}}$ 이라 하자. 비퇴화 형식의 동형류에서 $q\sim q'$ 를 두 형식의 비등방 부분이 동형이라는 관계로 정의한다. 이 동치류의 집합에 $\perp$ 를 덧셈, $\otimes$ 를 곱셈으로 주면 가환환이 되고, 이것이 $W(K)$ 다.

$\mathbb R$ 위에서 $\langle 1,-1\rangle=\mathbb H$ 의 비등방 부분은 $0$ 이므로 그 류는 영원소이고, $\langle 1\rangle\perp\langle -1\rangle\sim 0$ 이다.

## Pfister 형식

$a_1,\dots,a_n\in K^{\times}$ 에 대해 다음 형식을 $n$ 겹 **Pfister 형식(Pfister form)** 이라 한다.

$$
\langle\langle a_1,\dots,a_n\rangle\rangle=\bigotimes\big(\langle 1\rangle\perp\langle -a_i\rangle\big)
$$

텐서곱은 $i=1,\dots,n$ 에 걸친다. $\langle\langle a\rangle\rangle=\langle 1,-a\rangle$ 이다. $\mathbb R$ 위의 다음 형식은 네 제곱의 합이다.

$$
\langle\langle -1,-1\rangle\rangle=\langle 1,1\rangle\otimes\langle 1,1\rangle=\langle 1,1,1,1\rangle
$$

# 성질

## Witt 분해와 소거

Witt 분해(Witt decomposition)에 따르면, 모든 비퇴화 형식 $q$ 는 다음 꼴로 쓰이고 비등방 형식 $q_{\mathrm{an}}$ 과 정수 $m\ge0$ 이 유일하게 정해진다.

$$
q\cong q_{\mathrm{an}}\perp m\mathbb H
$$

Witt 소거(Witt cancellation)에 따르면 $q_1\perp q\cong q_2\perp q$ 이면 $q_1\cong q_2$ 다.

## Witt 환의 연산

항등원은 $\langle 1\rangle$ 이고 영원소는 쌍곡형식 $m\mathbb H$ 의 류다. $\langle a\rangle\otimes\langle b\rangle=\langle ab\rangle$ 이고 $-\langle a\rangle=\langle -a\rangle$ 이다. $\langle a\rangle$ 은 $a$ 의 제곱류에만 의존하므로 $W(K)$ 는 $K^{\times}/(K^{\times})^{2}$ 의 원소들로 생성된다. $n$ 겹 Pfister 형식의 차원은 $2^{n}$ 이다.

## 기본 아이디얼과 여과

차원을 $2$ 로 나눈 나머지를 보내는 사상 $W(K)\to\mathbb Z/2$ 는 환 준동형이고, 그 핵 $I=I(K)$ 를 **기본 아이디얼**이라 한다. $I$ 는 짝수 차원 형식의 류로 이루어진다.

거듭제곱 $I\supseteq I^2\supseteq I^3\supseteq\cdots$ 의 처음 두 층이 고전적 불변량이고, 다음 두 동형이 있다.

$$
\begin{gathered}
I/I^2\cong K^{\times}/(K^{\times})^{2}\cr
I^2/I^3\cong{\mathrm{Br}}_2(K)
\end{gathered}
$$

앞의 동형은 판별식이, 뒤의 동형은 Hasse–Witt 불변량이 준다. $I^{n}$ 은 $n$ 겹 Pfister 형식들로 가법적으로 생성된다[^1].

## Milnor 추측

여과의 모든 층이 [Galois 코호몰로지](galois-cohomology.md)와 같다는 다음 동형이 Milnor 의 추측이고, Voevodsky 가 증명했다[^2].

$$
I^{n}/I^{n+1}\cong H^{n}\big(K,\mathbb Z/2\big)
$$

$n=0,1,2$ 는 차원, 판별식, Hasse–Witt 불변량이고 그 위는 이들의 고차 유사물이다. 같은 논문의 또 다른 동형이 [Milnor K 이론](milnor-k-theory.md)의 군 $K_n^{M}(K)/2$ 를 같은 코호몰로지와 맺는다.

## Pfister 형식의 등방성

Pfister 에 따르면 Pfister 형식이 등방이면 쌍곡이다.

$\langle\langle a\rangle\rangle=\langle 1,-a\rangle$ 이 등방일 필요충분조건은 $a$ 가 $K$ 에서 제곱이라는 것이고, 그때 이 형식은 $\mathbb H$ 다. 일반 $n$ 에서는 Pfister 형식이 표현하는 $0$ 이 아닌 값들이 군을 이룬다는 성질로 귀납한다.

## 구체적인 Witt 환

| K | W(K) | 완전 불변량 |
| --- | --- | --- |
| $\mathbb C$ | $\mathbb Z/2$ | 차원을 $2$ 로 나눈 나머지 |
| $\mathbb R$ | $\mathbb Z$ | 부호수 $r-s$ |
| $\mathbb F_q$, $q\equiv1\thinspace(4)$ | $\mathbb F_2\lbrack C_2\rbrack$ | 차원 나머지와 판별식 |
| $\mathbb F_q$, $q\equiv3\thinspace(4)$ | $\mathbb Z/4$ | 차원 나머지와 판별식 |
| $\mathbb Q_p$, $p$ 홀수 | 위수 16 의 환 | 차원, 판별식, Hasse 불변량 |

$\mathbb Q_2$ 의 Witt 환은 위수가 32 다. [유한체](finite-fields.md)에서는 비등방 형식의 차원이 $2$ 를 넘지 못하므로 $W(\mathbb F_q)$ 의 위수가 $4$ 다.

## 비틀림과 순서

$K$ 에 순서가 하나라도 있으면(형식적 실체) 그 순서마다 부호수 준동형 $W(K)\to\mathbb Z$ 가 있다.

Pfister 의 국소-전역 원리에 따르면, $W(K)$ 의 원소가 비틀림일 필요충분조건은 모든 순서에서 부호수가 $0$ 이라는 것이다.

형식적 실체가 아닌 체에서는 순서가 없으므로 $W(K)$ 가 전부 비틀림이고, 비틀림 원소의 위수는 언제나 $2$ 의 거듭제곱이다. $W(K)$ 의 소아이디얼 스펙트럼은 $K$ 의 순서 공간과 맺어진다.

# 활용

- 수체 위의 분류. $\mathbb Q$ 위의 형식은 차원, 판별식, Hasse 불변량, 부호수로 결정된다. $W(\mathbb Q)$ 에서 $W(\mathbb R)$ 과 모든 $W(\mathbb Q_p)$ 의 곱으로 가는 사상이 단사라는 것이 Hasse–Minkowski 정리의 Witt 환 판본이다. Hasse 불변량은 [Brauer 군](brauer-groups.md)의 원소로 읽는다.
- 대수적 $K$ 이론. Milnor 추측이 $I^{n}/I^{n+1}$, $K_n^{M}(K)/2$, $H^{n}(K,\mathbb Z/2)$ 세 쪽을 맺으므로 이차형식의 계산이 $K$ 이론의 계산으로 옮겨진다.
- 수술 이론. 다양체의 [수술 장애](surgery-theory.md)가 [기본군](fundamental-group.md)의 [군환](group-rings.md) 위 이차형식의 Witt 군에 값을 갖는다. 짝수 차원의 장애군이 그 Witt 군이다.
- 실대수기하. $W(K)$ 의 소아이디얼 스펙트럼이 $K$ 의 순서 공간과 맺어지므로, [실폐체](real-closed-fields.md) 위의 반대수집합을 다루는 데 쓰인다.

[^1]: T. Y. Lam, *Introduction to Quadratic Forms over Fields*, Graduate Studies in Mathematics 67, American Mathematical Society, 2005. Witt 분해와 소거는 1 장, 기본 아이디얼과 Pfister 형식은 2 장과 10 장이다.

[^2]: V. Voevodsky, "Motivic cohomology with Z/2 coefficients", Publ. Math. IHÉS 98 (2003), 59–104. Iⁿ/Iⁿ⁺¹ 쪽 진술은 D. Orlov, A. Vishik, V. Voevodsky, "An exact sequence for Kᴹ∗/2 with applications to quadratic forms", Ann. of Math. 165 (2007), 1–13.

# 연관 문서

## 선수지식

- [이차형식](quadratic-forms.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #number_theory #field_theory
