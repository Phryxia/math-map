# Sharkovskii 정리

# 개요

**Sharkovskii 정리(Sharkovskii's theorem)** 는 구간을 자기 자신으로 보내는 연속함수를 되풀이해 적용할 때, 어떤 주기의 점이 있으면 다른 어떤 주기들의 점이 반드시 있는지를 하나의 순서로 정한 정리다. 함수 $f$ 를 계속 적용하면 $x\to f(x)\to f(f(x))\to\cdots$ 가 세 번 만에 처음 자리로 돌아오는 점이 있을 때, 두 번 만에 돌아오는 점도 있는지를 묻는 문제가 그 예다.

정리는 정수들의 순서 $3,5,7,\dots$ 에서 시작해 $\dots,4,2,1$ 로 끝나는 순서를 주고, 앞의 주기가 있으면 뒤의 주기가 모두 있다고 답한다. 주기 $3$ 은 맨 앞이므로 주기 $3$ 이 있으면 모든 주기가 있다.

# 직관

$\lbrack 0,2\rbrack$ 위의 함수 $f$ 를 $\lbrack 0,1\rbrack$ 에서 $f(x)=x+1$, $\lbrack 1,2\rbrack$ 에서 $f(x)=4-2x$ 로 둔다. $f(0)=1$, $f(1)=2$, $f(2)=0$ 이므로 $0$ 은 세 번 만에 돌아온다.

$I_0=\lbrack 0,1\rbrack$, $I_1=\lbrack 1,2\rbrack$ 로 두면 $f(I_0)=I_1$ 이고 $f(I_1)=\lbrack 0,2\rbrack$ 는 $I_0$ 과 $I_1$ 을 모두 덮는다. $f(I_1)\supseteq I_1$ 이므로 $f(x)-x$ 는 $I_1$ 의 양 끝에서 부호가 바뀌고, [중간값 정리](intermediate-value-theorem.md)로 $f(x)=x$ 인 점 $4/3$ 이 $I_1$ 안에 있다.

두 번 만에 돌아오는 점은 $I_0\to I_1\to I_0$ 를 따라 찾는다. $x\in I_0$ 이면 $f(x)=x+1\in I_1$ 이고 $f(f(x))=2-2x$ 이므로, $2-2x=x$ 에서 $x=2/3$ 이다. $2/3\to 5/3\to 2/3$ 이 주기 $2$ 의 궤도다.

같은 방법으로 $I_1$ 에 $n-1$ 번 머문 뒤 $I_0$ 으로 갔다가 돌아오는 고리를 따라가면 모든 $n$ 에 대해 주기 $n$ 의 점이 나온다. 구간이 다른 구간을 덮는 관계만으로 주기점이 생긴다.

# 정의

## 주기점

$f:I\to I$ 와 $x\in I$ 에 대해 $f^n(x)=x$ 이고 $1\le k\lt n$ 에서 $f^k(x)\ne x$ 이면 $x$ 를 **주기 $n$ 의 점(periodic point of period $n$)** 이라 한다. 여기서 $f^n$ 은 $f$ 를 $n$ 번 합성한 것이다. 직관 절의 $f$ 에서 $4/3$ 은 주기 $1$, $2/3$ 은 주기 $2$, $0$ 은 주기 $3$ 의 점이다.

## Sharkovskii 순서

양의 정수 전체에 다음 순서 $\triangleright$ 를 준다.

$$
\begin{aligned}
&3\triangleright 5\triangleright 7\triangleright 9\triangleright\cdots\cr
&\triangleright 2\cdot 3\triangleright 2\cdot 5\triangleright 2\cdot 7\triangleright\cdots\cr
&\triangleright 2^2\cdot 3\triangleright 2^2\cdot 5\triangleright\cdots\cr
&\triangleright\cdots\triangleright 2^3\triangleright 2^2\triangleright 2\triangleright 1
\end{aligned}
$$

$1$ 보다 큰 홀수를 커지는 순서로 늘어놓고, 그 $2$ 배, $4$ 배, $\dots$ 를 차례로 늘어놓은 뒤, 마지막에 $2$ 의 거듭제곱을 작아지는 순서로 둔다. 모든 양의 정수가 정확히 한 번 나오는 전순서다. 이것을 **Sharkovskii 순서(Sharkovskii ordering)** 라 한다.

# 성질

## Sharkovskii 정리

$I\subseteq\mathbb R$ 가 구간이고 $f:I\to I$ 가 연속일 때, $f$ 가 주기 $m$ 의 점을 갖고 $m\triangleright n$ 이면 $f$ 는 주기 $n$ 의 점을 갖는다[^1].

증명의 도구는 직관 절의 두 사실이다. 닫힌 구간 $J,K$ 에서 $f(J)\supseteq K$ 이면 $f(J')=K$ 인 닫힌 부분구간 $J'\subseteq J$ 가 있다. $f(J)\supseteq J$ 이면 중간값 정리로 $J$ 안에 고정점이 있다. 주기 $m$ 의 궤도의 점들이 자르는 구간들 사이에 덮는 관계를 그래프로 그리고, 길이 $n$ 의 고리를 찾아 위 두 사실로 주기 $n$ 의 점을 만든다.

## 주기 3

주기 $3$ 의 점이 있으면 모든 주기의 점이 있다. T.-Y. Li 와 J. A. Yorke 가 Sharkovskii 와 독립적으로 증명했다[^2]. 직관 절의 고리 $I_1\to\cdots\to I_1\to I_0\to I_1$ 이 증명이다. $n\ge 4$ 에서 얻은 점은 $n-1$ 번 연속으로 $I_1$ 에 머무르므로, $I_0$ 과 $I_1$ 의 공통점 $1$ 이 아니고 주기가 $n$ 보다 작을 수 없다.

## 역방향

모든 $m$ 에 대해, 주기 $m$ 의 점을 갖고 $k\triangleright m$ 인 주기 $k$ 의 점은 갖지 않는 연속함수 $f:\lbrack 0,1\rbrack\to\lbrack 0,1\rbrack$ 가 있다[^1]. 그래서 이 순서는 더 강하게 바꿀 수 없다. $2$ 의 거듭제곱 주기만 갖는 함수도 있다.

## 구간의 필요성

원 위에서는 정리가 성립하지 않는다. 원을 $120^\circ$ 돌리는 회전은 모든 점이 주기 $3$ 이고 고정점이 없다. 직선과 구간에서는 중간값 정리가 쓰이므로 이런 일이 생기지 않는다.

# 활용

- [분기 이론](bifurcation-theory.md)의 주기 배가. 매개변수에 따라 바뀌는 구간 사상에서 주기 $1,2,4,8,\dots$ 의 궤도가 차례로 생기는 것은 Sharkovskii 순서의 끝부분을 거꾸로 거슬러 올라가는 것이다. [로지스틱 사상](logistic-map.md) $x\mapsto rx(1-x)$ 는 $r=1+\sqrt 8$ 에서 주기 $3$ 의 궤도가 생기고, 그 뒤로는 모든 주기가 있다.
- 주기점의 존재 판정. 수치 계산에서 주기 $3$ 의 궤도 하나를 찾으면 모든 주기의 궤도가 있다는 결론이 계산 없이 나온다.

[^1]: A. N. Sharkovskii, "Coexistence of cycles of a continuous map of the line into itself", Ukrainskii Matematicheskii Zhurnal 16 (1964), 61–71.
[^2]: T.-Y. Li, J. A. Yorke, "Period three implies chaos", American Mathematical Monthly 82 (1975), 985–992.

# 연관 문서

## 선수지식

- [중간값 정리](intermediate-value-theorem.md)

## 더 알아보기

- [로지스틱 사상](logistic-map.md)

#analysis #topology
