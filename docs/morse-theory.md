# Morse 이론

# 개요

**Morse 이론(Morse theory)** 은 다양체 위의 함수가 평평해지는 점들을 보고 그 다양체의 모양을 알아내는 방법이다. 도넛을 세워 놓고 높이를 재면 기울기가 $0$ 인 점이 바닥, 구멍 아래의 안장, 구멍 위의 안장, 꼭대기의 네 곳이고, 공에서는 바닥과 꼭대기 두 곳뿐이다. Morse 이론은 높이를 올리며 이런 점을 지날 때마다 그 종류에 맞는 조각이 붙는다는 것을 보여, 이런 점의 개수와 종류로 다양체의 구멍 수를 제한한다.

# 직관

[원환면](torus.md)을 세워 놓고 높이 $f$ 를 재면서 $M^a=\lbrace p:f(p)\le a\rbrace$ 가 $a$ 를 올릴 때 어떻게 바뀌는지 본다. 바닥에서 시작하면 $M^a$ 는 원판이다. 아래쪽 구멍의 높이를 지나면 원판에 띠 하나가 붙어 원기둥이 되고, 위쪽 구멍의 높이를 지나면 띠가 하나 더 붙고, 꼭대기를 지나면 원판으로 덮여 원환면이 닫힌다. 모양이 바뀐 높이는 네 곳뿐이고 그 네 점이 $\nabla f=0$ 인 점이다.

바닥에서는 원판(0 차원 조각), 두 안장에서는 띠(1 차원 조각), 꼭대기에서는 뚜껑(2 차원 조각)이 붙는다. 차원별 개수를 교대로 더하면 다음 식처럼 [Euler 지표](euler-characteristic.md)가 나온다.

$$
\chi(T^2)=1-1-1+1=0
$$

그 밖의 높이 구간에서는 $M^a$ 가 위상동형으로 유지되고, 기울기를 따라 흐르면 더 낮은 $M^a$ 로 밀어 내릴 수 있다. 위상이 바뀌는 높이는 $\nabla f=0$ 인 점의 높이뿐이므로, 그 점들의 개수와 종류로 다양체를 조각으로 짜 맞출 수 있다.

# 정의

## Morse 함수

[콤팩트](compactness.md) 매끄러운 다양체 $M$ 과 매끄러운 함수 $f:M\to\mathbb R$ 에 대해 $df_p=0$ 인 점 $p$ 를 **임계점(critical point)** 이라 한다. 임계점 $p$ 에서 국소좌표로 쓴 Hesse [행렬](matrices.md)(Hessian matrix) $H_p(f)$ 는 다음 행렬이다.

$$
H_p(f)=\Bigl(\frac{\partial^2f}{\partial x_i\partial x_j}(p)\Bigr)
$$

$H_p(f)$ 가 가역이면 $p$ 를 **비퇴화(nondegenerate)** 라 하고, 음의 [고윳값](eigenvalues.md)의 개수를 $p$ 의 **지표(index)** $\lambda(p)$ 라 한다. 세워 놓은 원환면의 높이함수에서 바닥의 Hesse 행렬은 고윳값이 둘 다 양수라 지표가 $0$ 이고, 두 안장은 지표가 $1$, 꼭대기는 지표가 $2$ 다.

모든 임계점이 비퇴화인 $f$ 를 **Morse 함수(Morse function)** 라 한다. 세워 놓은 원환면의 높이함수는 Morse 함수다. 원환면을 바닥에 눕혀 놓고 높이를 재면 맨 위와 맨 아래가 원 전체로 된 임계점이 되어 Hesse 행렬이 가역이 아니므로 Morse 함수가 아니다.

## 기울기 흐름과 Morse 복합체

$M$ 에 [Riemann 계량](riemannian-metrics.md)을 주고 $-\nabla f$ 의 흐름을 본다. 임계점 $p$ 에서 흘러나오는 점 전체를 **불안정 다양체(unstable manifold)** $W^u(p)$, 흘러들어오는 점 전체를 **안정 다양체(stable manifold)** $W^s(p)$ 라 한다. 세워 놓은 원환면에서 꼭대기의 불안정 다양체는 바닥으로 흘러내리는 점 대부분을 담은 2 차원 조각이고, 바닥의 안정 다양체도 2 차원이다.

모든 쌍에서 $W^u(p)$ 와 $W^s(q)$ 가 [횡단](transversality.md)으로 만나면 $(f,g)$ 를 **Morse–Smale 쌍(Morse–Smale pair)** 이라 한다. 세워 놓은 원환면에서는 위 안장에서 아래 안장으로 가는 흐름선이 있어 두 1 차원 곡선이 2 차원 곡면 안에서 곡선을 따라 겹치므로 횡단이 아니고, 원환면을 조금 기울이면 Morse–Smale 쌍이 된다. Morse–Smale 쌍에서 지표 $k$ 인 임계점을 기저로 하는 자유 아벨군 $C_k$ 와, $\lambda(p)-\lambda(q)=1$ 인 쌍을 잇는 흐름선을 부호와 함께 센 경계사상 $\partial_k$ 의 모음을 **Morse 복합체(Morse complex)** 라 한다. 경계사상은 다음 두 조건을 만족한다.

$$
\begin{gathered}
\partial_k:C_k\to C_{k-1}\cr
\partial_{k-1}\circ\partial_k=0
\end{gathered}
$$

# 성질

## Morse 보조정리

비퇴화성과 지표는 좌표 선택에 무관하다. $p$ 가 지표 $\lambda$ 인 비퇴화 임계점이면 $p$ 의 근방에 좌표 $(x_1,\dots,x_n)$ 이 있어 다음 식이 성립한다. 이것이 Morse 보조정리(Morse lemma)다.

$$
f=f(p)-x_1^2-\cdots-x_\lambda^2+x_{\lambda+1}^2+\cdots+x_n^2
$$

따라서 비퇴화 임계점은 고립되어 있다. 불안정 다양체 $W^u(p)$ 는 차원 $\lambda(p)$ 의 열린 원판이다. Morse 함수는 $C^\infty(M)$ 에서 조밀하므로 어느 다양체에도 존재한다.

## 아래 집합의 변화

$f^{-1}(\lbrack a,b\rbrack)$ 이 콤팩트이고 임계점을 포함하지 않으면 $M^a$ 와 $M^b$ 는 미분동형이고 $M^b$ 는 $M^a$ 로 변형수축한다.

증명은 $-\nabla f/\Vert\nabla f\Vert^2$ 의 흐름을 시간 $b-a$ 만큼 따라가는 것이다. 이 [벡터장](vector-fields.md)에서 $f$ 는 일정한 속도로 줄므로 흐름이 $M^b$ 를 $M^a$ 위로 보낸다.

$f^{-1}(\lbrack a,b\rbrack)$ 에 지표 $\lambda$ 인 임계점 하나만 있으면 $M^b$ 는 $M^a$ 에 $\lambda$ 세포 하나를 붙인 것과 호모토피 동치다.

두 정리를 임계값마다 적용하면 $M$ 이 임계점 하나당 세포 하나를 갖는 [CW 복합체](cw-complexes.md)(CW complex, closure-finite weak topology)와 [호모토피 동치](homotopy-equivalence.md)가 된다.

## Morse 부등식

지표 $k$ 인 임계점의 개수를 $c_k$, [호몰로지](homology.md)의 $k$ 차 Betti 수를 $b_k$ 라 하면 다음 Morse 부등식(Morse inequalities)이 성립한다.

$$
\begin{gathered}
c_k\ge b_k\cr
\sum(-1)^kc_k=\sum(-1)^kb_k=\chi(M)
\end{gathered}
$$

두 합은 모든 $k$ 에 걸친다. 더 강하게 모든 $k$ 에서 $c_k-c_{k-1}+\cdots+(-1)^kc_0\ge b_k-b_{k-1}+\cdots+(-1)^kb_0$ 가 성립한다. 세포 구조에서 $C_k$ 의 계수가 $c_k$ 이고 호몰로지는 그 부분몫이므로 부등식이 따라온다.

$c_k=b_k$ 가 모든 $k$ 에서 성립하는 Morse 함수를 완전(perfect) 하다고 한다. 세워 놓은 원환면의 높이함수는 $(c_0,c_1,c_2)=(1,2,1)=(b_0,b_1,b_2)$ 이므로 완전하다. 복소 사영공간의 점을 동차좌표 $\lbrack z_0:\cdots:z_n\rbrack$ 로 적으면 다음 함수도 완전하다.

$$
f\lbrack z\rbrack=\frac{\sum k\vert z_k\vert^2}{\sum\vert z_k\vert^2}
$$

두 합은 $k=0,\dots,n$ 에 걸친다. 이 함수는 지표가 모두 짝수라 경계사상이 모두 $0$ 이 된다.

## Morse 호몰로지

Morse–Smale 쌍에서 $(C_\ast,\partial)$ 의 호몰로지는 $M$ 의 특이 호몰로지와 동형이고, $f$ 와 계량의 선택에 무관하다. 이 호몰로지를 Morse 호몰로지(Morse homology)라 한다.

같은 다양체에 서로 다른 Morse 함수를 주면 복합체는 달라지지만 호몰로지는 같다. 두 함수를 잇는 호모토피에서 연쇄사상을 만들어 동형을 얻는다.

이 구성은 임계점을 세고 흐름선을 세는 것만으로 호몰로지를 주므로, 무한차원 상황에서 특이 호몰로지를 쓸 수 없을 때 대신 쓸 수 있다. [순간자 Floer 호몰로지](instanton-floer-homology.md)는 Chern–Simons 범함수의 임계점을 평탄 접속으로, 흐름선을 순간자로 읽어 같은 형태를 세운다.

## 임계점의 하한

$M$ 위의 모든 Morse 함수가 적어도 Betti 수의 합 $b_0+b_1+\cdots+b_n$ 개의 임계점을 갖는다. 콤팩트 다양체에서는 최댓값과 최솟값이 이미 임계점 둘을 준다.

임계점이 둘뿐인 Morse 함수를 갖는 콤팩트 다양체는 구면과 위상동형이다(Reeb 정리, Reeb's theorem). 두 임계점은 최솟값과 최댓값이라 지표가 $0$ 과 $n$ 이고, $M$ 은 두 원판을 경계로 붙인 것이 된다.

# 활용

- 고차원 Poincaré 추측. [s-코보디즘 정리](s-cobordism.md)의 증명은 [코보디즘](cobordism.md) 위의 Morse 함수를 잡고 임계점을 쌍으로 지워 나간다. 차원이 $5$ 이상이면 상쇄할 임계점 쌍을 잇는 흐름선을 Whitney 기교(Whitney trick)로 분리할 수 있고, 임계점을 전부 지우면 곱 구조가 나온다.
- Lefschetz 올다발(Lefschetz fibration). [대수다양체](algebraic-varieties.md)에 정칙 함수의 Morse 이론을 적용하면 특이 올을 지날 때 생기는 [소멸 사이클](vanishing-cycles.md)이 호몰로지의 생성원을 준다. Andreotti 와 Frankel 은 [Lefschetz 초평면 정리](lefschetz-hyperplane-theorem.md)(Lefschetz hyperplane theorem)를 이 방식으로 증명했다.
- 점근 전개. 적분 $\int e^{-f(x)/\hbar}\thinspace dx$ 의 $\hbar\to0$ 전개에서 주된 기여가 $f$ 의 임계점에서 나오고, 비퇴화 조건이 Gauss 적분으로 각 항을 계산하게 한다. [정류위상법](stationary-phase.md)과 [Laplace 방법](laplace-method.md)이 이 계산이다.
- 최적화의 안장점. 비볼록 함수의 임계점을 지표로 분류하면 극소점과 안장점이 갈라진다. 지표가 $1$ 이상인 임계점에서 내려가는 방향이 있다는 것이 기울기 방법이 안장점에 머물지 않는 근거다.

# 연관 문서

## 선수지식

- [다양체](manifolds.md)
- [단체 호몰로지](homology.md)

## 더 알아보기

### 다양체의 위상

- [s-코보디즘 정리와 고차원 Poincaré 추측](s-cobordism.md)
- [Kirby 계산법](kirby-calculus.md)
- [Lusternik–Schnirelmann 범주](lusternik-schnirelmann-category.md)

### 복소 다양체와 Floer 이론

- [소멸 사이클](vanishing-cycles.md)
- [Lefschetz 초평면 정리](lefschetz-hyperplane-theorem.md)
- [순간자 Floer 호몰로지](instanton-floer-homology.md)

#differential_geometry #topology #algebraic_topology
