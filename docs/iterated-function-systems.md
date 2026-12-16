# 반복함수계

# 개요

**반복함수계(iterated function system, IFS)** 는 거리를 일정 비율로 줄이는 사상 몇 개를 모은 것이다. [Cantor 집합](cantor-set.md)은 $\lbrack 0,1\rbrack$ 을 $1/3$ 로 줄여 왼쪽 끝에 두는 사상과 오른쪽 끝에 두는 사상, 두 개의 상으로 자기 자신을 정확히 덮는다. 사상 목록만 주었을 때 이렇게 자기 자신을 덮는 집합이 하나뿐인지, 그 집합을 어떻게 얻는지가 문제다. 반복함수계는 집합 사이에 거리를 주고 그 거리에서 [축약사상 고정점 정리](banach-fixed-point.md)를 써서, 그런 집합이 하나뿐이고 아무 집합에서 시작해 사상을 되풀이하면 그 집합에 다가간다는 것을 보인다.

# 직관

직선 위에 다음 두 사상을 놓는다.

$$
\begin{gathered}
f_1(x)=\frac{x}{3}\cr
f_2(x)=\frac{x}{3}+\frac23
\end{gathered}
$$

집합 $A$ 를 두 상의 합집합 $f_1(A)\cup f_2(A)$ 로 보내는 규칙을 $F$ 라 한다. $F(\lbrack 0,1\rbrack)$ 은 $\lbrack 0,1/3\rbrack$ 과 $\lbrack 2/3,1\rbrack$ 의 합집합이고, 이것은 Cantor 집합을 만들 때 가운데 세 번째를 한 번 뺀 집합이다. $F$ 를 한 번 더 쓰면 두 구간이 각각 셋으로 나뉘어 가운데가 빠진 구간 넷이 된다. $F$ 를 $n$ 번 쓴 집합이 Cantor 집합의 $n$ 단계이고, Cantor 집합 $C$ 는 $F(C)=C$ 를 만족한다.

출발 집합을 바꾼다. 점 하나 $\lbrace 0\rbrace$ 에서 시작해 $F$ 를 한 번, 두 번 쓰면 다음 두 집합이 나온다.

$$
\begin{gathered}
F(\lbrace 0\rbrace)=\lbrace 0,2/3\rbrace\cr
F^2(\lbrace 0\rbrace)=\lbrace 0,2/9,2/3,8/9\rbrace
\end{gathered}
$$

$F^n(\lbrace 0\rbrace)$ 은 $n$ 단계에 남은 길이 $3^{-n}$ 짜리 구간 $2^n$ 개의 왼쪽 끝점이다. 그래서 Cantor 집합의 모든 점이 $F^n(\lbrace 0\rbrace)$ 의 어떤 점과 $3^{-n}$ 이내에 있다. 점 하나에서 시작해도 $\lbrack 0,1\rbrack$ 에서 시작한 것과 같은 집합에 다가간다.

두 집합이 가깝다는 것을 수로 적는다. $\lbrack 0,1\rbrack$ 과 $F(\lbrack 0,1\rbrack)$ 을 보면, 뒤의 것은 앞의 것 안에 있고 앞의 것의 점 가운데 뒤의 것에서 가장 먼 점은 $1/2$ 이며 그 거리가 $1/6$ 이다. 한 단계 더 가면 $F(\lbrack 0,1\rbrack)$ 과 $F^2(\lbrack 0,1\rbrack)$ 사이에서 가장 먼 거리가 $1/18$ 이다. $F$ 를 쓸 때마다 이 거리가 $1/3$ 배가 되므로, 집합을 점 하나로 보면 $F$ 는 축약사상이다.

# 정의

## 반복함수계

$(X,d)$ 가 완비인 [거리 공간](metric-spaces.md)이고 $f_1,\dots,f_m$ 이 $X$ 에서 $X$ 로 가는 축약사상이라 하자. 곧 $0\le r_i\lt 1$ 인 $r_i$ 가 있어 모든 $x,y$ 에 대해 다음 부등식이 성립한다.

$$
d(f_i(x),f_i(y))\le r_i\thinspace d(x,y)
$$

모임 $\lbrace f_1,\dots,f_m\rbrace$ 을 **반복함수계** 라 하고 $r=\max_i r_i$ 를 그 축약 계수라 한다. 직관 절의 $f_1$, $f_2$ 는 $X=\lbrack 0,1\rbrack$ 위의 반복함수계이고 $r=1/3$ 이다.

## Hausdorff 거리

$X$ 의 공집합이 아닌 콤팩트 부분집합 전체를 $\mathcal K(X)$ 라 한다. $A\in\mathcal K(X)$ 와 $\varepsilon\ge 0$ 에 대해 $A$ 에서 거리 $\varepsilon$ 이내의 점 전체를 $A_\varepsilon$ 이라 한다. 두 집합 $A,B\in\mathcal K(X)$ 사이의 **Hausdorff 거리(Hausdorff distance)** 는 다음 값이다.

$$
d_H(A,B)=\inf\lbrace\varepsilon\ge 0 : A\subseteq B_\varepsilon,\ B\subseteq A_\varepsilon\rbrace
$$

각 집합이 다른 집합의 $\varepsilon$ 근방에 들어가는 가장 작은 $\varepsilon$ 이다. 직관 절의 계산이 이 값이다. $\lbrack 0,1\rbrack$ 과 $F(\lbrack 0,1\rbrack)$ 의 Hausdorff 거리는 $1/6$ 이고, $\lbrace 0\rbrace$ 과 $\lbrack 0,1\rbrack$ 의 Hausdorff 거리는 $1$ 이다.

## Hutchinson 작용소와 끌개

반복함수계의 **Hutchinson 작용소(Hutchinson operator)** 는 $\mathcal K(X)$ 에서 $\mathcal K(X)$ 로 가는 다음 사상이고, 합집합은 $i=1$ 부터 $m$ 까지 걸친다.

$$
F(A)=\bigcup f_i(A)
$$

$F(K)=K$ 인 $K\in\mathcal K(X)$ 를 반복함수계의 **끌개(attractor)** 라 한다. 직관 절의 반복함수계에서 끌개는 Cantor 집합이다.

# 성질

## Hutchinson 정리

**Hutchinson 정리(Hutchinson's theorem)**. 완비 거리 공간 위의 반복함수계는 끌개 $K$ 를 꼭 하나 갖는다. 모든 $A\in\mathcal K(X)$ 에 대해 다음 부등식이 성립한다[^1].

$$
d_H(F^n(A),K)\le r^n d_H(A,K)
$$

증명은 세 사실에서 시작한다. $X$ 가 완비이면 $(\mathcal K(X),d_H)$ 도 완비다. 축약 계수 $r_i$ 인 사상은 두 집합 사이의 Hausdorff 거리를 $r_i$ 배 이하로 줄인다. 합집합에 대해서는 다음 부등식이 성립한다.

$$
d_H(A\cup B,A'\cup B')\le\max\big(d_H(A,A'),d_H(B,B')\big)
$$

뒤의 두 사실에서 $F$ 가 축약 계수 $r$ 인 축약사상이 되고, 축약사상 고정점 정리가 고정점의 존재, 유일성, 수렴 속도를 준다.

## 콜라주 정리

**콜라주 정리(collage theorem)**. 모든 $A\in\mathcal K(X)$ 에 대해 다음 부등식이 성립한다[^2].

$$
d_H(A,K)\le\frac{d_H(A,F(A))}{1-r}
$$

$F(K)=K$ 이므로 삼각부등식에서 다음 부등식이 나오고, 이것을 $d_H(A,K)$ 에 대해 정리한다.

$$
d_H(A,K)\le d_H(A,F(A))+d_H(F(A),F(K))\le d_H(A,F(A))+r\thinspace d_H(A,K)
$$

집합 $A$ 를 그 축소 사본 몇 개로 거의 덮을 수 있으면, 그 사상들의 끌개가 $A$ 에 가깝다.

## 주소

길이 $n$ 의 첨자열 $i_1i_2\cdots i_n$ 마다 $K$ 에 $f_{i_n}$ 부터 $f_{i_1}$ 까지 차례로 적용한 부분집합이 있고, 그 지름이 $r^n\mathrm{diam}\thinspace K$ 이하다. 무한 첨자열 $i_1i_2\cdots$ 를 주면 이 집합들이 줄어드는 열을 이루어 한 점으로 모인다. 이렇게 $\lbrace 1,\dots,m\rbrace^{\mathbb N}$ 에서 $K$ 로 가는 연속 전사가 생기고, 첨자열을 그 점의 주소(address)라 한다. Cantor 집합에서 주소는 3진법 전개에서 $0$ 과 $2$ 만 쓴 숫자열이다.

## 열린집합 조건과 차원

$f_i$ 가 비율 $r_i$ 인 닮음사상(similarity), 곧 모든 거리를 정확히 $r_i$ 배로 바꾸는 사상이라 하자. 공집합이 아닌 유계 열린집합 $V$ 가 있어 $f_i(V)\subseteq V$ 이고 $f_i(V)$ 들이 서로 겹치지 않으면, 반복함수계가 **열린집합 조건(open set condition)** 을 만족한다고 한다. 이 조건 아래에서 끌개의 [Hausdorff 차원](hausdorff-dimension.md)은 다음 방정식을 푼 $s$ 다[^1][^3]. 합은 $i=1$ 부터 $m$ 까지 걸친다.

$$
\sum r_i^s=1
$$

이것이 Moran 방정식(Moran equation)이다. 직관 절의 반복함수계는 $V=(0,1)$ 로 조건을 만족하고, $2\cdot 3^{-s}=1$ 에서 $s=\log 2/\log 3$ 이다. 열린집합 조건이 없으면 $\dim_H K\le s$ 만 성립한다.

## 불변측도

확률 $p_1,\dots,p_m$ 을 사상마다 주면 다음 등식을 만족하는 확률측도 $\mu$ 가 꼭 하나 있고, 그 받침이 끌개 $K$ 다[^1]. 합은 $i=1$ 부터 $m$ 까지 걸친다.

$$
\mu(E)=\sum p_i\thinspace\mu(f_i^{-1}(E))
$$

증명은 Hutchinson 정리와 같은 꼴이다. 받침이 콤팩트한 확률측도 공간에 [최적 수송](optimal-transport.md)의 1차 Wasserstein 거리를 주면 위 식의 우변이 축약 계수 $r$ 인 축약사상이다. 직관 절의 반복함수계에 $p_1=p_2=1/2$ 를 주면 $\mu$ 의 분포함수가 Cantor 함수(Cantor function)다.

## 무작위 반복

점 $x_0$ 에서 시작해 단계마다 첨자 $i$ 를 확률 $p_i$ 로 뽑아 $x_{n+1}=f_i(x_n)$ 으로 옮긴다. 이 절차를 혼돈 게임(chaos game)이라 한다.

```javascript
// 반복함수계 maps 와 확률 probs 로 끌개 위의 점 N 개를 얻는다
function chaosGame(maps, probs, x0, N, burnIn) {
  let x = x0;
  const points = [];
  for (let n = 0; n < burnIn + N; n++) {
    const i = sampleIndex(probs); // 확률 probs[i] 로 첨자를 뽑는다
    const f = maps[i];
    x = f(x);
    if (n >= burnIn) points.push(x);
  }
  return points;
}
```

$K$ 까지의 거리는 $d(x_n,K)\le r^n d(x_0,K)$ 로 줄어든다. 모든 $p_i$ 가 양수이면 길이 $k$ 의 모든 첨자열이 확률 $1$ 로 무한히 자주 나타나므로, 궤도는 확률 $1$ 로 $K$ 의 모든 점에 얼마든지 가까이 간다. 궤도의 시간 평균은 불변측도 $\mu$ 에 대한 적분으로 수렴한다[^4]. 이것은 [에르고딕 정리](ergodic-theorem.md)의 한 꼴이다.

# 활용

- 자기유사 집합의 구성. Cantor 집합, [Sierpiński 삼각형](sierpinski-triangle.md)(비율 $1/2$ 인 사상 셋), [Koch 곡선](koch-curve.md)(비율 $1/3$ 인 사상 넷)이 끌개로 나온다. Moran 방정식이 [Hausdorff 차원](hausdorff-dimension.md) 문서의 자기유사 집합 절에 적힌 차원 $\log 3/\log 2$, $\log 4/\log 3$ 을 준다.
- 프랙탈 영상 압축(fractal image compression). 영상을 그 일부를 줄이고 옮긴 사본 몇 개로 덮는 아핀 사상을 찾아 사상의 계수만 저장한다. 콜라주 정리가 덮은 오차로 복원 오차를 누르고, 복원은 Hutchinson 작용소를 아무 영상에서 되풀이해 얻는다[^2].
- 특이연속분포. 끌개의 Lebesgue 측도가 $0$ 이면 불변측도는 Lebesgue 측도와 서로 특이하다. $p_1=p_2=1/2$ 인 Cantor 집합 위의 불변측도는 원자도 없어서, 그 분포함수인 Cantor 함수가 [Cantor 집합](cantor-set.md) 문서의 특이연속분포의 예다.
- 축약사상 고정점 정리의 쓰임. 점 대신 집합과 측도의 공간에서 같은 정리를 쓰는 예이고, [축약사상 고정점 정리](banach-fixed-point.md) 문서의 활용 절이 이 쓰임을 든다.

[^1]: John E. Hutchinson, "Fractals and self similarity", *Indiana University Mathematics Journal* 30(5), 1981, 713–747. 끌개의 존재와 유일성, 열린집합 조건 아래의 차원, 불변측도.
[^2]: Michael F. Barnsley, *Fractals Everywhere*, Academic Press, 1988. 콜라주 정리와 영상 근사.
[^3]: P. A. P. Moran, "Additive functions of intervals and Hausdorff measure", *Proceedings of the Cambridge Philosophical Society* 42, 1946, 15–23.
[^4]: John H. Elton, "An ergodic theorem for iterated maps", *Ergodic Theory and Dynamical Systems* 7(4), 1987, 481–488.

# 연관 문서

## 선수지식

- [축약사상 고정점 정리](banach-fixed-point.md)
- [Hausdorff 차원](hausdorff-dimension.md)

## 더 알아보기

- [Koch 곡선](koch-curve.md)
- [Sierpiński 삼각형](sierpinski-triangle.md)
- [Sierpiński 카펫](sierpinski-carpet.md)

#measure_theory #analysis #topology #probability
