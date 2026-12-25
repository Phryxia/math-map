# Heron 공식

# 개요

**Heron 공식(Heron's formula)** 은 삼각형의 넓이를 세 변의 길이만으로 계산하는 공식이다. 세 변이 $13$, $14$, $15$ 미터인 삼각형 모양의 땅을 줄자로만 재었다면 각도도 높이도 모르는 채 넓이를 구해야 한다. Heron 공식은 세 변의 길이의 합의 절반 $s$ 와 $s$ 에서 각 변을 뺀 세 수를 곱해 제곱근을 취하는 것으로 넓이 $84$ 를 준다.

# 직관

변 $14$ 를 밑변으로 놓고 $B=(0,0)$, $C=(14,0)$ 이라 한다. 꼭짓점 $A=(x,y)$ 는 $B$ 에서 $13$, $C$ 에서 $15$ 떨어져 있으므로 다음 두 등식을 만족한다.

$$
\begin{gathered}
x^2+y^2=169\cr
(x-14)^2+y^2=225
\end{gathered}
$$

두 식을 빼면 $-28x+196=56$ 이므로 $x=5$ 이고, $y=12$ 다. 높이가 $12$ 이므로 넓이는 $14\cdot 12/2=84$ 다.

같은 계산을 변의 길이를 문자로 두고 하면 높이의 제곱이 변의 길이의 다항식으로 나온다. 그 다항식은 네 개의 일차식의 곱으로 인수분해되고, 그 결과가 Heron 공식이다. $13,14,15$ 에서는 $s=21$ 이고 $21\cdot 8\cdot 7\cdot 6=7056=84^2$ 이다.

# 정의

변의 길이가 $a$, $b$, $c$ 인 삼각형에서 $s=(a+b+c)/2$ 를 **반둘레(semiperimeter)** 라 한다. Heron 공식에 따르면 삼각형의 넓이 $S$ 는 다음 값이다.

$$
S=\sqrt{s(s-a)(s-b)(s-c)}
$$

직관 절의 삼각형에서는 $s=21$, $s-a=8$, $s-b=7$, $s-c=6$ 이다. $s-a\gt 0$, $s-b\gt 0$, $s-c\gt 0$ 은 세 삼각부등식이므로, 근호 안이 양수라는 조건은 세 길이로 삼각형을 만들 수 있다는 조건과 동치다.

# 성질

## 내적으로 하는 증명

꼭짓점 $A$ 를 원점에 두고 $u=B-A$, $v=C-A$ 로 쓴다. [내적](inner-product-spaces.md)으로 계산하면 $a^2=\vert u-v\vert^2$ 은 $b^2+c^2-2u\cdot v$ 와 같다. 넓이 $S$ 는 $\vert u\vert^2\vert v\vert^2-(u\cdot v)^2$ 의 제곱근의 절반이다. 둘을 합치면 다음 등식이 나온다.

$$
16S^2=4b^2c^2-(b^2+c^2-a^2)^2
$$

오른쪽은 제곱의 차이므로 다음 식처럼 두 번 인수분해된다.

$$
\begin{gathered}
16S^2=\left(a^2-(b-c)^2\right)\left((b+c)^2-a^2\right)\cr
=(a-b+c)(a+b-c)(b+c-a)(a+b+c)
\end{gathered}
$$

네 인수가 각각 $2(s-b)$, $2(s-c)$, $2(s-a)$, $2s$ 이므로 Heron 공식이 나온다.

## Cayley–Menger 행렬식

같은 식을 [행렬식](determinants.md)으로 적으면 다음 등식이 된다.

$$
16S^2=-\det\begin{pmatrix}0&1&1&1\cr 1&0&c^2&b^2\cr 1&c^2&0&a^2\cr 1&b^2&a^2&0\end{pmatrix}
$$

이 행렬식을 Cayley–Menger 행렬식(Cayley–Menger determinant)이라 한다. 꼭짓점 사이의 거리의 제곱으로 단체의 부피를 주는 식이고, 사면체의 여섯 모서리 길이로 부피를 구하는 식이 같은 꼴의 $5\times 5$ 행렬식이다. 직관 절의 삼각형에서 행렬식은 $-112896=-16\cdot 84^2$ 이다.

## Brahmagupta 공식

**Brahmagupta 공식(Brahmagupta's formula)** 에 따르면, 원에 내접하는 사각형의 변의 길이가 $a,b,c,d$ 이고 $s$ 가 네 길이의 합의 절반일 때 넓이는 다음 값이다.

$$
S=\sqrt{(s-a)(s-b)(s-c)(s-d)}
$$

$d=0$ 으로 두면 Heron 공식이다. 가로 $3$, 세로 $4$ 인 직사각형은 원에 내접하고 $s=7$ 이므로 $\sqrt{4\cdot 3\cdot 4\cdot 3}=12$ 다.

## Heron 삼각형

세 변과 넓이가 모두 정수인 삼각형을 Heron 삼각형(Heronian triangle)이라 한다. $(3,4,5)$ 는 넓이 $6$, $(5,5,6)$ 은 넓이 $12$, 직관 절의 $(13,14,15)$ 는 넓이 $84$ 다. $(13,14,15)$ 는 밑변 $14$ 의 높이 $12$ 로 두 직각삼각형 $(5,12,13)$ 과 $(9,12,15)$ 로 나뉜다.

# 활용

- 측량. 땅을 삼각형으로 나누고 변의 길이만 재어 넓이를 더한다.
- 수치 계산. 한 변이 다른 두 변의 합에 가까운 납작한 삼각형에서 Heron 공식을 그대로 쓰면 $s-a$ 에서 유효숫자가 사라진다. $a\ge b\ge c$ 로 정렬하고 다음 식처럼 괄호를 묶으면 이 손실이 생기지 않는다.

$$
S=\frac14\sqrt{\left(a+(b+c)\right)\left(c-(a-b)\right)\left(c+(a-b)\right)\left(a+(b-c)\right)}
$$

- 거리 기하. Cayley–Menger 행렬식은 점들 사이의 거리만 주어졌을 때 그 점들이 유클리드 공간에 놓일 수 있는지를 판정하는 데 쓰이고, 삼각형에서는 근호 안이 음이 아닌 조건이 곧 삼각부등식이다.

# 연관 문서

## 선수지식

- [내적 공간](inner-product-spaces.md)
- [행렬식](determinants.md)

## 더 알아보기

- [Euler 삼각형 공식](euler-triangle-formula.md)
- [쌍심 사각형](bicentric-quadrilateral.md)
- [Viviani 정리](viviani-theorem.md)
- [Hadwiger–Finsler 부등식](hadwiger-finsler-inequality.md)
- [Bretschneider 공식](bretschneider-formula.md)

#algebra #linear_algebra #combinatorics
