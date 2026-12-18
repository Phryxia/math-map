# 탁구 보조정리

# 개요

**탁구 보조정리(ping-pong lemma)** 는 두 변환이 만드는 군이 관계 없이 자유로운지를 판정하는 방법이다. 평면에서 행렬 $A$ 는 점을 가로로 밀고 $B$ 는 세로로 미는데, $A$, $B$, 그 역을 아무렇게나 섞은 곱이 항등변환이 되는 일이 있는지 묻는다. 곱의 개수가 무한하므로 하나씩 계산해서는 답이 나오지 않는다. 탁구 보조정리는 두 변환이 점을 서로 겹치지 않는 두 영역 사이로 공처럼 주고받는 것만 확인하면 어떤 곱도 항등변환이 아님을 준다.

# 직관

다음 두 행렬이 평면에 작용한다.

$$
\begin{gathered}
A=\begin{pmatrix}1&2\cr 0&1\end{pmatrix}\cr
B=\begin{pmatrix}1&0\cr 2&1\end{pmatrix}
\end{gathered}
$$

$X_1=\lbrace(x,y):\vert x\vert\gt\vert y\vert\rbrace$, $X_2=\lbrace(x,y):\vert x\vert\lt\vert y\vert\rbrace$ 로 둔다. $n\ne0$ 이면 $A^n(x,y)=(x+2ny,\ y)$ 이고, $(x,y)\in X_2$ 에서 $\vert x+2ny\vert\ge2\vert y\vert-\vert x\vert\gt\vert y\vert$ 이므로 $A^n$ 은 $X_2$ 를 $X_1$ 안으로 보낸다. 같은 계산으로 $B^n$ 은 $X_1$ 을 $X_2$ 안으로 보낸다.

곱 $AB^{-1}A$ 를 점 $(0,1)\in X_2$ 에 쓰면 $A$ 가 $(2,1)\in X_1$ 로, $B^{-1}$ 이 $(2,-3)\in X_2$ 로, $A$ 가 $(-4,-3)\in X_1$ 로 보낸다. 점이 $X_2$ 에서 출발해 $X_1$ 에서 끝나므로 제자리로 돌아올 수 없고, $AB^{-1}A$ 는 항등행렬이 아니다. $A$ 의 거듭제곱으로 시작하고 끝나는 모든 곱에서 같은 일이 일어난다.

# 정의

## 자유곱

군 $H_1$, $H_2$ 의 **자유곱(free product)** $H_1\ast H_2$ 는 $H_1$ 과 $H_2$ 의 항등원이 아닌 원소를 번갈아 늘어놓은 유한열 전체에, 두 열을 이은 뒤 같은 군의 원소가 이웃하면 곱하고 항등원이 되면 지우는 곱을 준 군이다. $H_1=\langle a\rangle$, $H_2=\langle b\rangle$ 가 무한순환군이면 $H_1\ast H_2$ 는 [군의 표시](group-presentations.md) 문서의 두 문자 자유군이다.

## 탁구 보조정리

군 $G$ 가 집합 $S$ 에 [작용](group-actions.md)하고 $H_1$, $H_2$ 가 $G$ 의 부분군이며 $\vert H_1\vert\ge3$, $\vert H_2\vert\ge2$ 라 하자. $S$ 의 공집합이 아닌 두 부분집합 $X_1$, $X_2$ 가 서로 겹치지 않고 다음 두 조건을 만족한다고 하자.

- 항등원이 아닌 $h\in H_1$ 은 $h(X_2)\subset X_1$ 을 만족한다.
- 항등원이 아닌 $h\in H_2$ 는 $h(X_1)\subset X_2$ 를 만족한다.

그러면 $H_1$, $H_2$ 가 생성하는 부분군은 자유곱 $H_1\ast H_2$ 와 동형이다[^1].

# 성질

## 보조정리의 증명

$H_1\ast H_2$ 에서 $G$ 로 가는 준동형이 단사임을 보이면 된다. $H_1$ 의 원소로 시작하고 끝나는 교대열 $w=h_1k_1h_2\cdots k_{m-1}h_m$ 은 $X_2$ 의 점을 오른쪽부터 차례로 $X_1$, $X_2$, $\dots$ 로 보내 $X_1$ 에 떨어뜨린다. $X_1$ 과 $X_2$ 가 겹치지 않으므로 $w$ 는 항등원이 아니다.

다른 꼴의 교대열은 $H_1$ 의 적당한 원소로 켤레를 취해 이 꼴로 바꾼다. $\vert H_1\vert\ge3$ 은 그 켤레 원소를 고를 여지를 준다.

## Sanov 부분군

직관 절의 $A$, $B$ 는 두 문자의 자유군을 생성한다. 이 부분군은 행렬식이 $1$ 인 $2\times2$ 정수 행렬의 군 $\mathrm{SL}(2,\mathbb Z)$ 에서 지표가 $12$ 이다.

성분 $2$ 를 $1$ 로 바꾼 두 행렬은 $\mathrm{SL}(2,\mathbb Z)$ 전체를 생성하고 자유군이 아니다. 실제로 다음 원소는 위수 $4$ 이다.

$$
\begin{pmatrix}1&1\cr 0&1\end{pmatrix}\begin{pmatrix}1&0\cr -1&1\end{pmatrix}\begin{pmatrix}1&1\cr 0&1\end{pmatrix}=\begin{pmatrix}0&1\cr -1&0\end{pmatrix}
$$

$n=\pm1$ 이면 $\vert x+ny\vert\gt\vert y\vert$ 가 $X_2$ 의 모든 점에서 성립하지 않아 탁구 조건이 깨진다.

## 모듈러 군의 분해

$\mathrm{PSL}(2,\mathbb Z)$ 는 위수 $2$ 인 원소 $z\mapsto-1/z$ 와 위수 $3$ 인 원소 $z\mapsto-1/(z+1)$ 이 생성하는 부분군들의 자유곱 $\mathbb Z/2\ast\mathbb Z/3$ 과 동형이다. 실수 직선의 음의 무리수를 $X_1$, 양의 무리수를 $X_2$ 로 두면 위수 $3$ 인 원소와 그 제곱은 양수를 음수로, 위수 $2$ 인 원소는 음수를 양수로 보내므로 탁구 보조정리를 쓴다[^1].

# 활용

- [Tits 대안](tits-alternative.md). 체 위의 유한생성 선형군은 유한 지표의 가해 부분군을 갖거나 두 문자의 자유군을 부분군으로 갖는다. 이것이 Tits 대안이고, 증명은 고윳값이 크게 갈라진 원소의 높은 거듭제곱 둘에 탁구 보조정리를 쓰는 것이다[^2].
- 증가와 순종성. 두 문자의 자유군을 부분군으로 가지면 [군의 증가](growth-of-groups.md)가 지수적이고 [순종군](amenable-groups.md)이 아니다. 탁구 보조정리가 그 부분군을 찾는 표준 방법이다.
- 쌍곡군. [쌍곡군](hyperbolic-groups.md)의 무한 위수 원소 둘이 경계에서 서로 다른 고정점을 가지면, 그 높은 거듭제곱들이 자유군을 생성한다.
- 역설적 분해. [Banach–Tarski 분해](banach-tarski.md)는 3 차원 회전군 안의 두 문자 자유군을 쓴다.

[^1]: P. de la Harpe, *Topics in Geometric Group Theory*, University of Chicago Press (2000), II 장.

[^2]: J. Tits, *Free subgroups in linear groups*, Journal of Algebra 20 (1972), 250–270.

# 연관 문서

## 선수지식

- [군의 표시](group-presentations.md)
- [군 작용](group-actions.md)

## 더 알아보기

- [Tits 대안](tits-alternative.md)

#group_theory #algebra
