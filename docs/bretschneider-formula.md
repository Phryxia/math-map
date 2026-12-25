# Bretschneider 공식

# 개요

**Bretschneider 공식(Bretschneider's formula)** 은 사각형의 네 변의 길이와 마주 보는 두 각으로 넓이를 주는 공식이다[^1]. 변의 길이가 모두 $1$ 인 사각형은 정사각형이면 넓이가 $1$ 이지만, 한 각이 $60^\circ$ 인 마름모로 찌그러뜨리면 넓이가 $\frac{\sqrt3}2$ 로 준다. 그래서 사각형의 넓이는 삼각형과 달리 변의 길이만으로 정해지지 않고, 원에 내접하는 사각형의 넓이를 변으로 주는 Brahmagupta 공식(Brahmagupta's formula)을 일반 사각형에 쓰면 틀린다. Bretschneider 공식은 [Heron 공식](heron-formula.md)의 꼴에 마주 보는 두 각의 합에서 나오는 보정항을 빼서 이 차이를 잡는다.

# 직관

대각선 하나를 그으면 사각형이 삼각형 둘로 나뉜다. 두 삼각형의 넓이는 각각 두 변과 그 사이 각의 사인으로 정해지고, 두 삼각형이 공유하는 대각선의 길이는 [삼각함수](trigonometric-functions.md)의 코사인 법칙으로 두 가지로 쓰인다. 넓이 식은 사인을, 대각선 식은 코사인을 담으므로 두 식을 제곱해 더하면 사인과 코사인이 $\sin^2+\cos^2=1$ 로 묶이고, 마주 보는 두 각은 합의 코사인으로만 남는다.

마주 보는 두 각의 합이 $180^\circ$ 이면, 곧 사각형이 원에 내접하면 보정항이 사라진다. 정사각형이 그렇고 넓이가 변만으로 정해진다. 마름모에서는 두 각이 같아 합이 $180°$ 가 아니므로 보정항이 넓이를 줄인다.

# 정의

사각형 $ABCD$ 에서 $a=AB$, $b=BC$, $c=CD$, $d=DA$ 이고 $s=\frac{a+b+c+d}2$ 라 하자. $B$ 와 $D$ 는 마주 보는 두 꼭짓점의 각이다. 넓이 $\Delta$ 는 다음을 만족한다[^1].

$$
\Delta^2=(s-a)(s-b)(s-c)(s-d)-abcd\cos^2\frac{B+D}2
$$

변이 모두 $1$ 인 마름모에서 $B=D=60^\circ$ 이면 $s=2$ 이고 $(s-a)(s-b)(s-c)(s-d)=1$ 이다. 보정항은 $\cos^2 60^\circ=\frac14$ 라서 $\Delta^2=\frac34$, 곧 $\Delta=\frac{\sqrt3}2$ 이다. 이것은 마름모를 정삼각형 둘로 나눈 넓이 $2\cdot\frac{\sqrt3}4$ 와 같다. 정사각형이면 $B+D=180^\circ$ 라 보정항이 $0$ 이고 $\Delta=1$ 이다.

# 성질

## 증명

대각선 $AC$ 로 나누면 삼각형 $ABC$ 와 $ACD$ 의 넓이가 $\frac12ab\sin B$ 와 $\frac12cd\sin D$ 이므로 다음이 성립한다[^1].

$$
4\Delta=2ab\sin B+2cd\sin D
$$

$AC^2$ 을 두 삼각형에서 코사인 법칙으로 쓴 두 식 $a^2+b^2-2ab\cos B$ 와 $c^2+d^2-2cd\cos D$ 가 같으므로 다음도 성립한다[^1].

$$
2ab\cos B-2cd\cos D=a^2+b^2-c^2-d^2
$$

두 식을 제곱해 더하면 $\sin^2+\cos^2=1$ 과 $\cos B\cos D-\sin B\sin D=\cos(B+D)$ 로 다음이 나온다.

$$
16\Delta^2+(a^2+b^2-c^2-d^2)^2=4a^2b^2+4c^2d^2-8abcd\cos(B+D)
$$

$\cos(B+D)=2\cos^2\frac{B+D}2-1$ 을 넣고 옮기면 다음과 같다.

$$
16\Delta^2=(2ab+2cd)^2-(a^2+b^2-c^2-d^2)^2-16abcd\cos^2\frac{B+D}2
$$

제곱의 차를 두 번 인수분해한다. 먼저 다음이 성립한다.

$$
(2ab+2cd)^2-(a^2+b^2-c^2-d^2)^2=\bigl((a+b)^2-(c-d)^2\bigr)\bigl((c+d)^2-(a-b)^2\bigr)
$$

각 괄호가 다시 두 일차식의 곱이 된다.

$$
(a+b-c+d)(a+b+c-d)(-a+b+c+d)(a-b+c+d)
$$

네 일차식은 차례로 $2(s-c)$, $2(s-d)$, $2(s-a)$, $2(s-b)$ 이므로 곱이 $16(s-a)(s-b)(s-c)(s-d)$ 이고, $16$ 으로 나누면 공식이 나온다.

## 공식들의 위계

사각형이 원에 내접하면 마주 보는 두 각의 합이 $180^\circ$ 라 보정항이 $0$ 이고, 남는 식이 Brahmagupta 공식이다[^2]. 여기서 $d=0$ 으로 두어 꼭짓점 둘을 겹치면 삼각형이 되고, $s$ 는 세 변의 합의 절반이 되어 Heron 공식 $\Delta^2=s(s-a)(s-b)(s-c)$ 가 나온다.

## 넓이가 가장 큰 사각형

네 변의 길이를 고정하면 $(s-a)(s-b)(s-c)(s-d)$ 는 그대로이고 $abcd\cos^2\frac{B+D}2\ge 0$ 이므로, 넓이는 $B+D=180^\circ$ 일 때 가장 크다. 곧 변의 길이가 정해진 사각형 가운데 넓이가 가장 큰 것은 원에 내접하는 사각형이다. 직관 절의 정사각형과 마름모가 그 예이고, 같은 변으로 만든 사각형에서 원에 내접하는 정사각형의 넓이 $1$ 이 가장 크다.

# 활용

- 측량. 땅의 네 변과 마주 보는 두 모서리의 각을 재면 대각선을 재지 않고 넓이를 계산한다.
- 등주 문제의 사각형 판본. 둘레가 아니라 네 변을 모두 고정했을 때 넓이를 가장 크게 하는 모양이 원에 내접하는 사각형이라는 것을 보정항의 부호로 보인다.

[^1]: Brilliant, "Bretschneider's Formula", https://brilliant.org/wiki/bretschneiders-formula/
[^2]: Wikipedia, "Bretschneider's formula", https://en.wikipedia.org/wiki/Bretschneider%27s_formula

# 연관 문서

## 선수지식

- [Heron 공식](heron-formula.md)
- [삼각함수](trigonometric-functions.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #combinatorics
